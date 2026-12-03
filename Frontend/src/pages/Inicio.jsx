import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import TarjetaAuto from '../components/TarjetaAuto'
import { API_URL } from '../api'

function Inicio() {
  const [autos, setAutos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const res = await fetch(`${API_URL}/autos/`)
        if (!res.ok) {
          throw new Error('Error al cargar destacados')
        }
        const data = await res.json()
        setAutos(data)
      } catch (err) {
        console.error(err)
        setError('No se pudieron cargar los vehículos destacados.')
      }
    }

    cargarDestacados()
  }, [])

  // los tres primeros como destacados
  const destacados = autos.slice(0, 3)

  return (
    <>
      <section className="portada">
        <div className="container">
          <p className="titulo mb-2">Autos usados seleccionados</p>
          <h1 className="mb-4">Encuentra<br />tu próximo auto</h1>
          <Link to="/catalogo" className="btn btn-amarillo">Ver catálogo →</Link>
        </div>
      </section>

      <section className="seccion seccion-gris">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Destacados</h2>
            <Link to="/catalogo" className="titulo text-dark text-decoration-none">Ver todos →</Link>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-4">
            {destacados.map(auto => (
              <div className="col-12 col-sm-6 col-lg-4" key={auto.id}>
                <TarjetaAuto auto={auto} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Inicio