import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { API_URL } from '../api'

function EditarAuto() {
  const { id } = useParams()

  // estados del formulario
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [anio, setAnio] = useState('')
  const [precio, setPrecio] = useState('')
  const [kilometraje, setKilometraje] = useState('0')
  const [combustible, setCombustible] = useState('BENCINA')
  const [descripcion, setDescripcion] = useState('')
  const [imagen, setImagen] = useState('')
  const [disponible, setDisponible] = useState(true)

  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  // cargar datos del auto al abrir la pagina
  useEffect(() => {
    const cargarAuto = async () => {
      try {
        const res = await fetch(`${API_URL}/autos/${id}/`)
        if (!res.ok) {
          throw new Error('No se encontro el auto')
        }
        const data = await res.json()
        setMarca(data.marca || '')
        setModelo(data.modelo || '')
        setAnio(data.anio || '')
        setPrecio(data.precio || '')
        setKilometraje(data.kilometraje ?? '0')
        setCombustible(data.combustible || 'BENCINA')
        setDescripcion(data.descripcion || '')
        setImagen(data.imagen || '')
        setDisponible(data.disponible ?? true)
      } catch (err) {
        console.error(err)
        setError('No se pudieron cargar los datos del auto.')
      } finally {
        setCargando(false)
      }
    }

    cargarAuto()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')

    const token = localStorage.getItem('token')
    if (!token) {
      setError('Debes iniciar sesión para editar un auto.')
      return
    }

    const autoActualizado = {
      marca,
      modelo,
      anio: parseInt(anio),
      precio: parseInt(precio),
      kilometraje: parseInt(kilometraje) || 0,
      combustible,
      descripcion,
      imagen,
      disponible,
    }

    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_URL}/autos/${id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify(autoActualizado),
      })

      if (res.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('usuario')
        setError('Sesión inválida. Vuelve a iniciar sesión.')
        return
      }
      
      if (!res.ok) {
        throw new Error('Error al actualizar')
      }

      setMensaje('Auto actualizado correctamente!')
    } catch (err) {
      console.error(err)
      setError('No se pudo actualizar el auto. Revisa la conexion con el backend.')
    }
  }

  return (
    <section className="seccion">
      <div className="container">
        <h1 className="mb-4">Editar auto #{id}</h1>

        {cargando && <p>Cargando datos...</p>}
        {mensaje && <div className="alert alert-success">{mensaje}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Marca</label>
            <input
              type="text"
              className="form-control"
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Modelo</label>
            <input
              type="text"
              className="form-control"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Año</label>
            <input
              type="number"
              className="form-control"
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Precio</label>
            <input
              type="number"
              className="form-control"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Kilometraje</label>
            <input
              type="number"
              className="form-control"
              value={kilometraje}
              onChange={(e) => setKilometraje(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Combustible</label>
            <select
              className="form-select"
              value={combustible}
              onChange={(e) => setCombustible(e.target.value)}
            >
              <option value="BENCINA">Bencina</option>
              <option value="DIESEL">Diésel</option>
              <option value="HIBRIDO">Híbrido</option>
              <option value="ELECTRICO">Eléctrico</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">URL Imagen</label>
            <input
              type="text"
              className="form-control"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Descripción</label>
            <textarea
              className="form-control"
              rows="3"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="checkDisponible"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="checkDisponible">
              Disponible
            </label>
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-amarillo">
              Guardar cambios
            </button>
            <Link to="/catalogo" className="btn btn-outline-secondary d-flex align-items-center">
              Volver
            </Link>
          </div>
        </form>
      </div>
    </section>
  )
}

export default EditarAuto
