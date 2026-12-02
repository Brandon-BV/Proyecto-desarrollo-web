import { Link } from 'react-router-dom'

function TarjetaAuto({ auto, onEliminar }) {
  return (
    <div className="card h-100 tarjeta-auto">
      <img
        src={auto.imagen}
        className="card-img-top tarjeta-auto-img"
        alt={`${auto.marca} ${auto.modelo}`}
      />
      <div className="card-body">
        <p className="texto-gris small mb-1">{auto.anio} · {auto.combustible}</p>
        <h5 className="card-title">{auto.marca} {auto.modelo}</h5>
        <p className="mb-2">{auto.kilometraje.toLocaleString('es-CL')} km</p>
        <p className="precio mb-3">${auto.precio.toLocaleString('es-CL')}</p>
        <div className="d-flex gap-2">
          <Link to={`/autos/${auto.id}`} className="btn btn-sm btn-outline-primary">
            Ver
          </Link>
          <Link to={`/editar/${auto.id}`} className="btn btn-sm btn-outline-dark">
            Editar
          </Link>
          {onEliminar && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onEliminar(auto.id)}
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default TarjetaAuto