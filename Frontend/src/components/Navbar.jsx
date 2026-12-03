import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  useLocation() // para que se actualice al cambiar de ruta
  const estaLogueado = Boolean(localStorage.getItem('token'))

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark barra">
      <div className="container">
        <Link to="/" className="marca">Concesionario de Autos</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/catalogo" className="nav-link">Catálogo</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/registrar" className="nav-link">Registrar auto</NavLink>
            </li>
            <li className="nav-item">
              {estaLogueado ? (
                <button
                  type="button"
                  onClick={cerrarSesion}
                  className="nav-link btn btn-link"
                >
                  Cerrar sesión
                </button>
              ) : (
                <NavLink to="/login" className="nav-link">Iniciar sesión</NavLink>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar