import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../api'

function Login() {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  
  const navigate = useNavigate()
  const usuarioGuardado = localStorage.getItem('usuario')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')

    try {
      const res = await fetch(`${API_URL}/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usuario, contrasena }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Error al iniciar sesión')
        return
      }

      // guardar token y usuario en localStorage
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', data.usuario)
      setMensaje(data.mensaje || 'Inicio de sesión exitoso')

      setTimeout(() => {
        navigate('/catalogo')
      }, 1000)
    } catch (err) {
      console.error(err)
      setError('No se pudo conectar con el servidor.')
    }
  }

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setMensaje('Sesión cerrada.')
  }

  return (
    <section className="seccion">
      <div className="container">
        <h1 className="mb-4">Iniciar sesión</h1>

        {mensaje && <div className="alert alert-success">{mensaje}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {usuarioGuardado ? (
          <div className="col-md-5">
            <p className="mb-3">
              Sesión iniciada como <strong>{usuarioGuardado}</strong>.
            </p>
            <button onClick={cerrarSesion} className="btn btn-outline-danger">
              Cerrar sesión
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="col-md-5">
            <div className="mb-3">
              <label className="form-label">Usuario</label>
              <input
                type="text"
                className="form-control"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-amarillo">
              Entrar
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Login
