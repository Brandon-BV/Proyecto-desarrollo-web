import { Link } from 'react-router-dom'

// datos de ejemplo hasta que el equipo defina los reales
const contacto = {
  telefono: '+56 9 1234 5678',
  email: 'contacto@ventadeautos.cl',
  direccion: 'Santiago, Chile',
  horario: 'Lunes a sábado, 10:00 a 19:00',
}

function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <Link to="/" className="marca">Concesionario de Autos</Link>
            <p className="texto-gris mt-2">Autos usados revisados y listos para entregar.</p>
          </div>

          <nav className="col-12 col-md-4" aria-label="Enlaces del pie de página">
            <p className="pie-titulo">Navegación</p>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/login">Iniciar sesión</Link></li>
            </ul>
          </nav>

          <div className="col-12 col-md-4">
            <p className="pie-titulo">Contacto</p>
            <address>
              <p><a href={`tel:${contacto.telefono.replace(/\s/g, '')}`}>{contacto.telefono}</a></p>
              <p><a href={`mailto:${contacto.email}`}>{contacto.email}</a></p>
              <p>{contacto.direccion}</p>
              <p>{contacto.horario}</p>
            </address>
          </div>
        </div>

        <p className="pie-derechos">© {anio} Concesionario de Autos</p>
      </div>
    </footer>
  )
}

export default Footer