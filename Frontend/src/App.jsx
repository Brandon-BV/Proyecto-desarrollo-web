import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import RegistrarAuto from './pages/RegistrarAuto'
import EditarAuto from './pages/EditarAuto'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/registrar" element={<RegistrarAuto />} />
          <Route path="/editar/:id" element={<EditarAuto />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App