import { Link, NavLink } from 'react-router-dom'

const navLinkClass = ({ isActive }) =>
  `nav-link${isActive ? ' active fw-semibold' : ''}`

export const Header = () => {
  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
            <i className="bi bi-controller text-primary fs-4" aria-hidden="true" />
            <span>Game Center</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Abrir menú de navegación"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/" end>
                  <i className="bi bi-house-door me-1" aria-hidden="true" />
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/prop">
                  <i className="bi bi-grid me-1" aria-hidden="true" />
                  Prop
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/rickandmorty">
                  <i className="bi bi-stars me-1" aria-hidden="true" />
                  Rick and Morty
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/recuperarcontra">
                  <i className="bi bi-key me-1" aria-hidden="true" />
                  Recuperar Contraseña
                </NavLink>
              </li>
            </ul>

            <div className="d-flex flex-column flex-lg-row gap-2">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? 'btn-light text-dark fw-semibold' : 'btn-outline-light'}`
                }
              >
                <i className="bi bi-box-arrow-in-right me-1" aria-hidden="true" />
                Login
              </NavLink>
              <NavLink
                to="/registrar"
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? 'btn-primary fw-semibold' : 'btn-primary'}`
                }
              >
                <i className="bi bi-person-plus me-1" aria-hidden="true" />
                Sign up
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
