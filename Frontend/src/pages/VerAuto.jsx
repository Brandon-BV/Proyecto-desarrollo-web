import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { API_URL } from '../api'

function VerAuto() {
  const { id } = useParams()
  const estaLogueado = Boolean(localStorage.getItem('token'))
  const [auto, setAuto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const cargarAuto = async () => {
      try {
        const res = await fetch(`${API_URL}/autos/${id}/`)
        if (!res.ok) {
          throw new Error('No se encontro el auto')
        }
        const data = await res.json()
        setAuto(data)
      } catch (err) {
        console.error(err)
        setError('No se pudo cargar el detalle del auto.')
      } finally {
        setCargando(false)
      }
    }

    cargarAuto()
  }, [id])

  return (
    <section className="seccion">
      <div className="container">
        {cargando && <p>Cargando...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {auto && (
          <div className="row g-4">
            <div className="col-md-6">
              <img
                src={auto.imagen}
                alt={`${auto.marca} ${auto.modelo}`}
                className="img-fluid w-100"
              />
            </div>

            <div className="col-md-6">
              <p className="texto-gris mb-1">{auto.anio} · {auto.combustible}</p>
              <h1 className="mb-3">{auto.marca} {auto.modelo}</h1>
              <p className="fs-3 fw-bold mb-3">${auto.precio.toLocaleString('es-CL')}</p>

              <p className="mb-2"><strong>Kilometraje:</strong> {auto.kilometraje.toLocaleString('es-CL')} km</p>
              <p className="mb-2">
                <strong>Estado:</strong> {auto.disponible ? 'Disponible' : 'No disponible'}
              </p>
              <p className="mb-4">
                <strong>Descripción:</strong> {auto.descripcion || 'Sin descripción.'}
              </p>

              <div className="d-flex gap-2">
                {estaLogueado && (
                  <Link to={`/editar/${auto.id}`} className="btn btn-amarillo">
                    Editar
                  </Link>
                )}
                <Link to="/catalogo" className="btn btn-outline-secondary d-flex align-items-center">
                  Volver al catálogo
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default VerAuto
