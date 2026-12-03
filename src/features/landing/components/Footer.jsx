import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <footer className="bg-dark text-light border-top border-secondary mt-auto py-4">
      <div className="container">
        <div className="row align-items-center gy-3">
          <div className="col-12 col-md-6 d-flex align-items-center justify-content-center justify-content-md-start gap-2">
            <Link
              to="/"
              className="text-light text-decoration-none d-inline-flex align-items-center gap-2"
              aria-label="Game Center"
            >
              <i className="bi bi-bootstrap-fill text-primary fs-4" aria-hidden="true" />
              <span className="fw-semibold">Game Center</span>
            </Link>
            <span className="text-secondary small">&copy; 2026 Company, Inc</span>
          </div>

          <div className="col-12 col-md-6">
            <ul className="nav justify-content-center justify-content-md-end list-unstyled d-flex gap-3 mb-0">
              <li>
                <a
                  className="text-secondary link-light fs-5"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className="text-secondary link-light fs-5"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
