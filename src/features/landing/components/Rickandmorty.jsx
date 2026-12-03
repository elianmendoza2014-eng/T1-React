import { useEffect, useState } from 'react'

export const Rickandmorty = () => {
  const [characters, setCharacters] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Espera 500 ms después de dejar de escribir para actualizar la búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  // Consulta la API cuando cambia la búsqueda o la página
  useEffect(() => {
    let ignore = false

    async function getCharacters() {
      try {
        setLoading(true)
        setMessage('')
        const response = await fetch(
          `https://rickandmortyapi.com/api/character?page=${page}&name=${encodeURIComponent(debouncedSearch)}`
        )

        if (ignore) return

        if (!response.ok) {
          setCharacters([])
          setTotalPages(1)
          setMessage(
            response.status === 429
              ? 'Demasiadas peticiones, espera un momento e intenta de nuevo.'
              : 'No se encontraron personajes con ese criterio.'
          )
          return
        }

        const data = await response.json()
        if (ignore) return
        setCharacters(data.results)
        setTotalPages(data.info.pages)
      } catch {
        if (ignore) return
        setCharacters([])
        setMessage('No se pudo conectar con la API, intenta de nuevo en un momento.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    getCharacters()
    return () => {
      ignore = true
    }
  }, [debouncedSearch, page])

  const handleSearch = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  return (
    <main className="container py-5">
      <div className="row align-items-center justify-content-between g-3 mb-4">
        <div className="col-12 col-md-6">
          <span className="badge text-bg-success mb-2">API REST</span>
          <h1 className="h2 fw-bold mb-0">Consumo API Rick y Morty</h1>
        </div>
        <div className="col-12 col-md-6 col-lg-5">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="bi bi-search" aria-hidden="true" />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Rick, Morty, Summer..."
              value={search}
              onChange={handleSearch}
              aria-label="Buscar personaje"
            />
            {search && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setSearch('')
                  setPage(1)
                }}
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      </div>

      {message && (
        <div className="alert alert-warning d-flex align-items-center gap-2" role="alert">
          <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary me-2" role="status">
            <span className="visually-hidden">Cargando personajes...</span>
          </div>
          <span className="text-body-secondary">Cargando personajes...</span>
        </div>
      ) : (
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3">
          {characters.map((character) => (
            <div className="col" key={character.id}>
              <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                <img
                  src={character.image}
                  className="card-img-top"
                  alt={character.name}
                  loading="lazy"
                />
                <div className="card-body text-center p-2 d-flex flex-column justify-content-between">
                  <div>
                    <h2 className="card-title h6 fw-bold mb-1 text-truncate" title={character.name}>
                      {character.name}
                    </h2>
                    <p className="card-text small text-body-secondary mb-2">
                      {character.species}
                    </p>
                  </div>
                  <div>
                    <span
                      className={`badge ${
                        character.status === 'Alive'
                          ? 'text-bg-success'
                          : character.status === 'Dead'
                            ? 'text-bg-danger'
                            : 'text-bg-secondary'
                      }`}
                    >
                      {character.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paginación */}
      <nav aria-label="Paginación de personajes" className="mt-4">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
          >
            <i className="bi bi-chevron-left me-1" aria-hidden="true" />
            Anterior
          </button>

          <span className="badge text-bg-light border text-dark fs-6 px-3 py-2">
            Página {page} de {totalPages}
          </span>

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || loading}
          >
            Siguiente
            <i className="bi bi-chevron-right ms-1" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </main>
  )
}
