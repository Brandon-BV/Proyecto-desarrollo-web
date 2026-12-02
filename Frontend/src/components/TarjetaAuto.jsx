function TarjetaAuto({ auto }) {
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
        <p className="precio mb-0">${auto.precio.toLocaleString('es-CL')}</p>
      </div>
    </div>
  )
}

export default TarjetaAuto