import autos from '../data/autos'
import TarjetaAuto from '../components/TarjetaAuto'

function Catalogo() {
  return (
    <section className="seccion">
      <div className="container">
        <h1 className="mb-1">Catálogo</h1>
        <p className="texto-gris mb-4">{autos.length} vehículos disponibles</p>
        <div className="row g-4">
          {autos.map(auto => (
            <div className="col-12 col-sm-6 col-lg-4" key={auto.id}>
              <TarjetaAuto auto={auto} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Catalogo