import { useState } from 'react'
import { Link } from 'react-router-dom'

export const Contrasena = () => {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow border-secondary bg-dark text-light rounded-4">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="badge text-bg-secondary mb-2">Seguridad</span>
                <h2 className="h3 fw-bold mb-2">¿Olvidaste tu contraseña?</h2>
                <p className="text-secondary small mb-0">
                  No te preocupes, te enviaremos un correo con las instrucciones de recuperación.
                </p>
              </div>

              {sent && (
                <div className="alert alert-info alert-dismissible fade show" role="alert">
                  Hemos enviado instrucciones de recuperación a <strong>{email}</strong>.
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={() => setSent(false)}
                  />
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="resetEmail" className="form-label text-light fw-semibold">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control bg-dark text-white border-secondary"
                    id="resetEmail"
                    placeholder="nombre@ejemplo.com"
                    aria-describedby="resetEmailHelp"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div id="resetEmailHelp" className="form-text text-secondary">
                    Escribe el correo con el que te registraste.
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold mb-3">
                  Recuperar contraseña
                </button>
              </form>

              <div className="text-center">
                <Link to="/login" className="text-decoration-none small text-info">
                  &larr; Volver a iniciar sesión
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
