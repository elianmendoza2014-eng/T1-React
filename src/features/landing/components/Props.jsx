const people = [
  {
    name: 'Katsuko Saruhashi',
    imageId: 'YfeOqp2',
    size: 120,
  },
  {
    name: 'Aklilu Lemma',
    imageId: 'OKS67lh',
    size: 90,
  },
  {
    name: 'Lin Lanying',
    imageId: '1bX5QH6',
    size: 60,
  },
]

function getImageUrl(person) {
  return `https://i.imgur.com/${person.imageId}s.jpg`
}

function Avatar({ person, size }) {
  return (
    <div className="card h-100 border-0 shadow-sm rounded-4 text-center p-4">
      <div className="card-body d-flex flex-column align-items-center justify-content-center gap-3">
        <img
          src={getImageUrl(person)}
          alt={person.name}
          width={size}
          height={size}
          className="rounded-circle object-fit-cover border border-3 border-primary-subtle shadow-sm"
          loading="lazy"
          decoding="async"
        />
        <div>
          <h3 className="h6 fw-bold mb-1">{person.name}</h3>
          <span className="badge text-bg-primary">{size}px &times; {size}px</span>
        </div>
      </div>
    </div>
  )
}

export const Props = () => {
  return (
    <main className="container py-5">
      <div className="text-center mb-4">
        <span className="badge text-bg-secondary mb-2">Ejemplo de Props</span>
        <h1 className="h2 fw-bold">Componentes Reutilizables con Props</h1>
        <p className="text-body-secondary mb-0">
          Cada tarjeta recibe un objeto <code>person</code> y un tamaño <code>size</code> mediante props.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {people.map((person) => (
          <div key={person.name} className="col-12 col-sm-6 col-md-4">
            <Avatar person={person} size={person.size} />
          </div>
        ))}
      </div>
    </main>
  )
}
