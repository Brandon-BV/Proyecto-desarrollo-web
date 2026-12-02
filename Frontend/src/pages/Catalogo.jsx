import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import TarjetaAuto from '../components/TarjetaAuto'

function Catalogo() {
  const [autos, setAutos] = useState([])
  const [autos, setAutos] = useState([])
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  // cargar autos desde la API al abrir la pagina
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/autos/')
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar')
        return res.json()})
      .then(data => setAutos(data))
      .catch(() => setError('No se pudieron cargar los autos.'))
  }, [])

  // funcion para eliminar un auto
  const eliminarAuto = async (id) => {
    const confirmar = window.confirm('¿Seguro que quieres eliminar este auto?')
    if (!confirmar) return

    setMensaje('')
    setError('')

    const token = localStorage.getItem('token')
    if (!token){
      setError('Debes iniciar sesión para eliminar un auto.')
      return
    }

    const token = localStorage.getItem('token')
    if (!token){
      setError('Debes iniciar sesión para eliminar un auto.')
      return
    }

    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`http://127.0.0.1:8000/api/autos/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Token ${token}`,
        },
      })

      if (!res.status == 401) {
        setError('Sesión inválida. Vuelve a iniciar sesión.')
        return
      }

      if (!res.ok) {
        throw new Error('Error al eliminar')
      }

      // sacar el auto eliminado de la lista
      setAutos(autos.filter(auto => auto.id !== id))
      setMensaje('Auto eliminado correctamente.')
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar el auto. Revisa la conexión con el backend.')
    }
  }

  return (
    <section className="seccion">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="mb-1">Catálogo</h1>
            <p className="texto-gris mb-0">{autos.length} vehículos disponibles</p>
          </div>
          <Link to="/registrar" className="btn btn-amarillo">
            + Crear auto
          </Link>
        </div>

        {mensaje && <div className="alert alert-success">{mensaje}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row g-4">
          {autos.map(auto => (
            <div className="col-12 col-sm-6 col-lg-4" key={auto.id}>
              <TarjetaAuto auto={auto} onEliminar={eliminarAuto} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Catalogo