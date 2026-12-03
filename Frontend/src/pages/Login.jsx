import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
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

  if (usuarioGuardado) {
    return (
      <section className="bienvenida-hero">
        <div className="bienvenida-filtro" />
        <div className="container bienvenida-contenido">
          <div className="linea-amarilla" />
          <h1 className="bienvenida-titulo mb-3">
            ¡Bienvenido/a,
            <br />
            <span>{usuarioGuardado}!</span>
          </h1>
          <p className="text-light fs-5 mb-4">
            Explora nuestro catálogo y encuentra tu próximo auto.
          </p>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <Link to="/catalogo" className="btn-amarillo-borde">
              Ir al Catálogo →
            </Link>
            <button
              onClick={cerrarSesion}
              className="btn btn-outline-light px-4 py-2"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </section>
    )
  }

return (
    <section className="bienvenida-hero">
      <div className="bienvenida-filtro" />
      <div className="container bienvenida-contenido">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-6 col-lg-5">
            <div className="login-caja">
              <div className="linea-amarilla mb-3" />
              <h1 className="mb-1">Iniciar sesión</h1>
              <p className="texto-gris small mb-4">
                Ingresa tus credenciales para administrar el catálogo
              </p>

              {mensaje && <div className="alert alert-success">{mensaje}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Usuario</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej: admin-test"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-amarillo w-100">
                  Entrar →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Login