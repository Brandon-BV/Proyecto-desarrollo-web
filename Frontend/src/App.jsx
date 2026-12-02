import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import RegistrarAuto from './pages/RegistrarAuto'
import EditarAuto from './pages/EditarAuto'
import VerAuto from './pages/VerAuto'
import Login from './pages/Login'
import Footer from './components/Footer'

// redirige al login si no hay token guardado
function RutaProtegida({ children }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/catalogo"
            element={
              <RutaProtegida>
                <Catalogo />
              </RutaProtegida>
            }
          />
          <Route
            path="/registrar"
            element={
              <RutaProtegida>
                <RegistrarAuto />
              </RutaProtegida>
            }
          />
          <Route
            path="/editar/:id"
            element={
              <RutaProtegida>
                <EditarAuto />
              </RutaProtegida>
            }
          />
          <Route
            path="/autos/:id"
            element={
              <RutaProtegida>
                <VerAuto />
              </RutaProtegida>
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App