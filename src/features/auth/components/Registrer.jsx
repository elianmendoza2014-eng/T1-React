import { useState } from 'react'
import { Link } from 'react-router-dom'

export const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })
  const [feedback, setFeedback] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      setFeedback({ type: 'danger', text: 'Las contraseñas no coinciden.' })
      return
    }
    setFeedback({
      type: 'success',
      text: `Cuenta creada correctamente para ${formData.firstName || formData.email}.`,
    })
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9 col-lg-6">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="badge text-bg-primary mb-2">Nuevo Usuario</span>
                <h2 className="h3 fw-bold mb-1">Crear Cuenta</h2>
                <p className="text-body-secondary small mb-0">
                  Únete a Game Center y explora el catálogo gamer
                </p>
              </div>

              {feedback && (
                <div className={`alert alert-${feedback.type} alert-dismissible fade show`} role="alert">
                  {feedback.text}
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={() => setFeedback(null)}
                  />
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="signUpFirstName" className="form-label fw-semibold">
                      Primer Nombre
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="signUpFirstName"
                      name="firstName"
                      placeholder="Ej. Carlos"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="signUpLastName" className="form-label fw-semibold">
                      Segundo Nombre
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="signUpLastName"
                      name="lastName"
                      placeholder="Ej. Andrés"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="signUpEmail" className="form-label fw-semibold">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="signUpEmail"
                    name="email"
                    placeholder="nombre@ejemplo.com"
                    aria-describedby="signUpEmailHelp"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <div id="signUpEmailHelp" className="form-text">
                    Nunca compartiremos tu correo electrónico con nadie.
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="signUpPassword" className="form-label fw-semibold">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="signUpPassword"
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="signUpConfirmPassword" className="form-label fw-semibold">
                      Confirmar contraseña
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="signUpConfirmPassword"
                      name="confirmPassword"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    id="signUpTerms"
                    name="terms"
                    className="form-check-input"
                    checked={formData.terms}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="signUpTerms" className="form-check-label">
                    Estoy de acuerdo con los términos y condiciones
                  </label>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
                  Crear cuenta
                </button>
              </form>

              <hr className="my-4" />

              <p className="text-center text-body-secondary small mb-0">
                ¿Ya tienes una cuenta?{' '}
                <Link to="/login" className="fw-semibold text-decoration-none">
                  Inicia sesión
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
