import { useState } from 'react'
import { API_URL } from '../api'

function RegistrarAuto() {
  // estados para los campos del auto
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [anio, setAnio] = useState('')
  const [precio, setPrecio] = useState('')
  const [kilometraje, setKilometraje] = useState('0')
  const [combustible, setCombustible] = useState('BENCINA')
  const [descripcion, setDescripcion] = useState('')
  const [imagen, setImagen] = useState('')
  const [disponible, setDisponible] = useState(true)

  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')

    const token = localStorage.getItem('token')
    if (!token){
      setError('Debes iniciar sesión para registrar un auto.')
      return
    }

    const nuevoAuto = {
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
      const res = await fetch(`${API_URL}/autos/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify(nuevoAuto),
      })

      if (res.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('usuario')
        setError('Sesión inválida. Vuelve a iniciar sesión.')
        return
      }

      if (!res.ok) {
        throw new Error('Error al guardar el auto')
      }

      const data = await res.json()
      console.log('Auto guardado:', data)
      setMensaje('Auto registrado con exito!')

      // limpiar campos
      setMarca('')
      setModelo('')
      setAnio('')
      setPrecio('')
      setKilometraje('0')
      setCombustible('BENCINA')
      setDescripcion('')
      setImagen('')
      setDisponible(true)
    } catch (err) {
      console.error(err)
      setError('No se pudo conectar con el servidor o hubo un error.')
    }
  }

  return (
    <section className="seccion">
      <div className="container">
        <h1 className="mb-4">Registrar nuevo auto</h1>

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
              placeholder="Ej: Toyota"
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
              placeholder="Ej: Corolla"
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
              placeholder="https://..."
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

          <button type="submit" className="btn btn-amarillo">
            Guardar Auto
          </button>
        </form>
      </div>
    </section>
  )
}

export default RegistrarAuto
