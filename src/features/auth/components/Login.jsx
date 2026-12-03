import { useState } from 'react'
import { Link } from 'react-router-dom'

export const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="badge text-bg-primary mb-2">Acceso</span>
                <h2 className="h3 fw-bold mb-1">Iniciar Sesión</h2>
                <p className="text-body-secondary small mb-0">
                  Ingresa tus credenciales para acceder a Game Center
                </p>
              </div>

              {submitted && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  Bienvenido de nuevo{email ? `, ${email}` : ''}.
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={() => setSubmitted(false)}
                  />
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="loginEmail" className="form-label fw-semibold">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="loginEmail"
                    placeholder="nombre@ejemplo.com"
                    aria-describedby="loginEmailHelp"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div id="loginEmailHelp" className="form-text">
                    Nunca compartiremos tu correo electrónico con nadie.
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <label htmlFor="loginPassword" className="form-label fw-semibold mb-1">
                      Contraseña
                    </label>
                    <Link to="/recuperarcontra" className="small text-decoration-none">
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </div>
                  <input
                    type="password"
                    className="form-control"
                    id="loginPassword"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    id="loginRemember"
                    className="form-check-input"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <label htmlFor="loginRemember" className="form-check-label">
                    Recordar contraseña
                  </label>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
                  Ingresar
                </button>
              </form>

              <hr className="my-4" />

              <p className="text-center text-body-secondary small mb-0">
                ¿Aún no tienes cuenta?{' '}
                <Link to="/registrar" className="fw-semibold text-decoration-none">
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
