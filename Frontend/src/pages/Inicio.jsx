import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import TarjetaAuto from '../components/TarjetaAuto'
import { API_URL } from '../api'

const IMAGENES_PORTADA = [
  {
    url: 'https://images.unsplash.com/photo-1632441730372-d8509de481d1?q=80&w=1920&auto=format&fit=crop',
    subtitulo: 'Autos usados seleccionados',
    titulo: 'Encuentra\ntu próximo auto',
  },
  {
    url: 'https://images.unsplash.com/photo-1506610654-064fbba4780c?q=80&w=1920&auto=format&fit=crop',
    subtitulo: 'Calidad y confianza garantizada',
    titulo: 'Conduce con\ntotal seguridad',
  },
  {
    url: 'https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1920&auto=format&fit=crop',
    subtitulo: 'Modelos inspeccionados',
    titulo: 'El estilo que\nbuscas hoy',
  },
]

function Inicio() {
  const [autos, setAutos] = useState([])
  const [error, setError] = useState('')
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const res = await fetch(`${API_URL}/autos/`)
        if (!res.ok) {
          throw new Error('Error al cargar destacados')
        }
        const data = await res.json()
        setAutos(data)
      } catch (err) {
        console.error(err)
        setError('No se pudieron cargar los vehículos destacados.')
      }
    }

    cargarDestacados()
  }, [])

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % IMAGENES_PORTADA.length)
    }, 5000)

    return () => clearInterval(intervalo)
  }, [])

  const anteriorSlide = () => {
    setIndice((prev) => (prev - 1 + IMAGENES_PORTADA.length) % IMAGENES_PORTADA.length)
  }

  const siguienteSlide = () => {
    setIndice((prev) => (prev + 1) % IMAGENES_PORTADA.length)
  }

  // los tres primeros como destacados
  const destacados = autos.slice(0, 3)
  const slideActual = IMAGENES_PORTADA[indice]

  return (
    <>
      <section className="portada">
        {IMAGENES_PORTADA.map((slide, idx) => (
          <div
            key={idx}
            className={`portada-slide ${idx === indice ? 'activa' : ''}`}
            style={{ backgroundImage: `url('${slide.url}')` }}
          />
        ))}
        <div className="portada-filtro" />

        <div className="container portada-contenido">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-4">
            <div>
              <p className="titulo text-warning mb-2">{slideActual.subtitulo}</p>
              <h1 className="mb-4" style={{ whiteSpace: 'pre-line' }}>
                {slideActual.titulo}
              </h1>
              <Link to="/catalogo" className="btn btn-amarillo">
                Ver catálogo →
              </Link>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="d-flex gap-2">
                {IMAGENES_PORTADA.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Ir a imagen ${idx + 1}`}
                    onClick={() => setIndice(idx)}
                    className={`portada-indicador ${idx === indice ? 'activo' : ''}`}
                  />
                ))}
              </div>
              <div className="d-flex gap-1">
                <button
                  type="button"
                  onClick={anteriorSlide}
                  className="btn-carrusel"
                  aria-label="Imagen anterior"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={siguienteSlide}
                  className="btn-carrusel"
                  aria-label="Imagen siguiente"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion seccion-gris">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Destacados</h2>
            <Link to="/catalogo" className="titulo text-dark text-decoration-none">
              Ver todos →
            </Link>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-4">
            {destacados.map((auto) => (
              <div className="col-12 col-sm-6 col-lg-4" key={auto.id}>
                <TarjetaAuto auto={auto} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Inicio