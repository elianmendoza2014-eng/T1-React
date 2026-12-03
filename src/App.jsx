import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './features/landing/components/Header.jsx'
import { Main } from './features/landing/components/Main.jsx'
import { Footer } from './features/landing/components/Footer.jsx'

// Páginas cargadas bajo demanda (solo se descargan al visitarlas)
const Login = lazy(() =>
  import('./features/auth/components/Login.jsx').then((m) => ({ default: m.Login }))
)
const SignUp = lazy(() =>
  import('./features/auth/components/Registrer.jsx').then((m) => ({ default: m.SignUp }))
)
const Contrasena = lazy(() =>
  import('./features/auth/components/Contrasena.jsx').then((m) => ({ default: m.Contrasena }))
)
const Rickandmorty = lazy(() =>
  import('./features/landing/components/Rickandmorty.jsx').then((m) => ({ default: m.Rickandmorty }))
)
const Props = lazy(() =>
  import('./features/landing/components/Props.jsx').then((m) => ({ default: m.Props }))
)

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 bg-body-tertiary">
        <Header />
        <div className="flex-grow-1">
          <Suspense
            fallback={
              <div className="d-flex justify-content-center align-items-center py-5 my-5">
                <div className="spinner-border text-primary me-2" role="status">
                  <span className="visually-hidden">Cargando...</span>
                </div>
                <span className="text-body-secondary">Cargando...</span>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registrar" element={<SignUp />} />
              <Route path="/recuperarcontra" element={<Contrasena />} />
              <Route path="/rickandmorty" element={<Rickandmorty />} />
              <Route path="/prop" element={<Props />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
