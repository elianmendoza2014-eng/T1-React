import React from 'react'
import { Link } from 'react-router-dom'

// Respeta el "base" de vite.config.js (/ en desarrollo y Vercel)
const BASE = import.meta.env.BASE_URL

export const Main = () => {
  const columns = [
    {
      title: 'PC Gamer de Entrada',
      badge: 'Inicial',
      img: `${BASE}PC1.jpg`,
      text: 'Una excelente opción para comenzar en el mundo del gaming. Ideal para juegos populares, tareas diarias y estudiantes que buscan buen rendimiento a un precio accesible.',
    },
    {
      title: 'PC Gamer Avanzada',
      badge: 'Recomendada',
      img: `${BASE}PC2.jpg`,
      text: 'Disfruta tus videojuegos favoritos con gráficos detallados, alta fluidez y potencia para realizar varias tareas al mismo tiempo.',
    },
    {
      title: 'PC Gamer a Medida',
      badge: 'Personalizable',
      img: `${BASE}PC3.jpg`,
      text: 'Configura tu equipo con los componentes que prefieras, desde el procesador y la tarjeta gráfica hasta la memoria RAM y el almacenamiento.',
    },
  ]

  const featurettes = [
    {
      badge: 'Rendimiento',
      title: 'Potencia extrema para tus videojuegos.',
      text: 'Las PC gamer de alto rendimiento combinan procesadores potentes, tarjetas gráficas dedicadas y sistemas de refrigeración eficientes. Son ideales para disfrutar juegos modernos, transmitir partidas y crear contenido digital.',
      img: `${BASE}PCC1.webp`,
    },
    {
      badge: 'Hardware',
      title: 'Componentes que marcan la diferencia',
      text: 'Cada componente cumple una función importante. El procesador gestiona las operaciones, la tarjeta gráfica genera los escenarios del juego, la memoria RAM facilita la multitarea y el SSD permite cargar programas y videojuegos rápidamente.',
      img: `${BASE}PCC2.webp`,
      reverse: true,
    },
    {
      badge: 'Ecosistema',
      title: 'Arma tu setup gamer ideal',
      text: 'Crea un espacio de juego adaptado a tus necesidades. Combina tu PC gamer con un monitor de alta frecuencia de actualización, teclado mecánico, ratón preciso y audífonos para conseguir una experiencia más completa.',
      img: `${BASE}PCC3.webp`,
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-dark text-light py-5 mb-5">
        <div className="container py-3">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <span className="badge text-bg-primary mb-3">Catálogo Gamer 2026</span>
              <h1 className="display-5 fw-bold lh-sm mb-3">
                Explora el mundo del gaming al siguiente nivel
              </h1>
              <p className="lead text-secondary mb-4">
                Descubre equipos diseñados para el máximo rendimiento en videojuegos, streaming y creación de contenido.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#catalogo" className="btn btn-primary btn-lg px-4">
                  Ver equipos
                </a>
                <Link to="/registrar" className="btn btn-outline-light btn-lg px-4">
                  Crear cuenta
                </Link>
              </div>
            </div>
            <div className="col-12 col-lg-5 text-center">
              <img
                src={`${BASE}PC1.jpg`}
                alt="Equipo Gamer Destacado"
                className="img-fluid rounded-4 shadow-lg object-fit-cover"
                width="480"
                height="320"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Marketing messaging and featurettes */}
      <div className="container pb-5" id="catalogo">
        {/* Three columns of text */}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Nuestras Categorías</h2>
          <p className="text-body-secondary">
            Elige el equipo que mejor se adapte a tu estilo de juego
          </p>
        </div>

        <div className="row g-4 text-center">
          {columns.map((item, index) => (
            <div key={item.title} className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4">
                <div className="card-body d-flex flex-column align-items-center">
                  <img
                    src={item.img}
                    alt={`PC ${index + 1}`}
                    className="rounded-circle object-fit-cover shadow-sm mb-3 border border-3 border-primary-subtle"
                    width="140"
                    height="140"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                  />
                  <span className="badge text-bg-secondary mb-2">{item.badge}</span>
                  <h3 className="h5 fw-semibold mb-2">{item.title}</h3>
                  <p className="text-body-secondary flex-grow-1">{item.text}</p>
                  <a className="btn btn-outline-primary mt-2" href="#destacados">
                    Ver más &raquo;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featurettes */}
        <div id="destacados">
          {featurettes.map((item) => (
            <React.Fragment key={item.title}>
              <hr className="my-5" />
              <div className="row align-items-center g-4">
                <div className={`col-12 col-md-7 ${item.reverse ? 'order-md-2' : ''}`}>
                  <span className="badge text-bg-primary-subtle text-primary-emphasis mb-2">
                    {item.badge}
                  </span>
                  <h2 className="display-6 fw-semibold lh-sm mb-3">
                    {item.title}
                  </h2>
                  <p className="lead text-body-secondary mb-0">{item.text}</p>
                </div>
                <div className={`col-12 col-md-5 ${item.reverse ? 'order-md-1' : ''}`}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-fluid rounded-4 shadow object-fit-cover w-100"
                    width="500"
                    height="360"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        <hr className="mt-5 mb-0" />
      </div>
    </main>
  )
}
