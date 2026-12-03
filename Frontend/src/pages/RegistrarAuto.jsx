import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { API_URL } from '../api'

function RegistrarAuto() {
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [anio, setAnio] = useState('')
  const [precio, setPrecio] = useState('')
  const [kilometraje, setKilometraje] = useState('0')
  const [combustible, setCombustible] = useState('Bencina')
  const [imagenUrl, setImagenUrl] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [disponible, setDisponible] = useState(true)

  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')

    const token = localStorage.getItem('token')
    if (!token) {
      setError('Debes iniciar sesión como administrador para registrar un auto.')
      return
    }

    try {
      const res = await fetch(`${API_URL}/autos/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          marca,
          modelo,
          anio: Number(anio),
          precio: Number(precio),
          kilometraje: Number(kilometraje),
          combustible,
          imagen_url: imagenUrl,
          descripcion,
          disponible,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'No se pudo registrar el auto. Revisa los datos.')
        return
      }

      setMensaje('Vehículo registrado correctamente.')
      setTimeout(() => {
        navigate('/catalogo')
      }, 1000)
    } catch (err) {
      console.error(err)
      setError('Error al conectar con el servidor.')
    }
  }

  return (
    <section className="formulario-hero">
      <div className="formulario-filtro" />
      <div className="container formulario-contenido">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9 col-xl-8">
            <div className="formulario-caja">
              <div className="linea-amarilla mb-3" />
              <h1 className="mb-1">Registrar nuevo auto</h1>
              <p className="texto-gris small mb-4">
                Completa los datos del vehículo que deseas publicar en el catálogo
              </p>

              {mensaje && <div className="alert alert-success">{mensaje}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Marca</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej: Toyota"
                      value={marca}
                      onChange={(e) => setMarca(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Modelo</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej: Corolla"
                      value={modelo}
                      onChange={(e) => setModelo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Año</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Ej: 2022"
                      value={anio}
                      onChange={(e) => setAnio(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Precio</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Ej: 15990000"
                      value={precio}
                      onChange={(e) => setPrecio(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Kilometraje</label>
                    <input
                      type="number"
                      className="form-control"
                      value={kilometraje}
                      onChange={(e) => setKilometraje(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Combustible</label>
                    <select
                      className="form-select"
                      value={combustible}
                      onChange={(e) => setCombustible(e.target.value)}
                    >
                      <option value="Bencina">Bencina</option>
                      <option value="Diésel">Diésel</option>
                      <option value="Híbrido">Híbrido</option>
                      <option value="Eléctrico">Eléctrico</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">URL Imagen</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://..."
                      value={imagenUrl}
                      onChange={(e) => setImagenUrl(e.target.value)}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Descripción</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Describe las características principales del vehículo..."
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                    />
                  </div>

                  <div className="col-12">
                    <div className="form-check mt-1">
                      <input
                        id="disponibleCheck"
                        type="checkbox"
                        className="form-check-input"
                        checked={disponible}
                        onChange={(e) => setDisponible(e.target.checked)}
                      />
                      <label htmlFor="disponibleCheck" className="form-check-label text-light">
                        Disponible para la venta
                      </label>
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-wrap justify-content-end gap-3 mt-4 pt-2 border-top border-secondary">
                  <Link to="/catalogo" className="btn btn-outline-light px-4 py-2 d-flex align-items-center">
                    Cancelar
                  </Link>
                  <button type="submit" className="btn btn-amarillo">
                    Guardar auto →
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegistrarAuto