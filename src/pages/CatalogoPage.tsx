import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import EstadoError from '../components/common/EstadoError'
import EstadoSinResultados from '../components/common/EstadoSinResultados'
import Header from '../components/common/Header'
import BarraFiltros from '../components/productos/BarraFiltros'
import ProductCard from '../components/productos/ProductCard'
import ProductCardSkeleton from '../components/productos/ProductCardSkeleton'
import Badge from '../components/ui/Badge'
import { useProductosQuery } from '../hooks/useProductosQuery'
import type { OrdenProductos } from '../services/productosService'

interface CatalogoPageProps {
  alAbrirCarrito: () => void
}

const CANTIDAD_SKELETONS = 6

function CatalogoPage({ alAbrirCarrito }: CatalogoPageProps) {
  const { categoria: categoriaParam } = useParams<{ categoria?: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const busquedaUrl = searchParams.get('q') ?? ''
  const [busqueda, setBusqueda] = useState(busquedaUrl)
  const [orden, setOrden] = useState<OrdenProductos>('destacados')

  const categoria = categoriaParam ? decodeURIComponent(categoriaParam) : 'Todas'

  useEffect(() => {
    const temporizador = setTimeout(() => {
      const limpio = busqueda.trim()
      if (limpio === busquedaUrl) {
        return
      }

      if (limpio) {
        setSearchParams({ q: limpio }, { replace: true })
      } else {
        setSearchParams({}, { replace: true })
      }
    }, 450)

    return () => clearTimeout(temporizador)
  }, [busqueda, busquedaUrl, setSearchParams])

  const {
    data: productos = [],
    isLoading,
    isError,
    refetch,
  } = useProductosQuery({
    busqueda: busquedaUrl,
    categoria,
    orden,
  })

  const cambiarCategoria = (nuevaCategoria: string) => {
    const query = busqueda.trim() ? `?q=${encodeURIComponent(busqueda.trim())}` : ''
    if (nuevaCategoria === 'Todas') {
      navigate(`/${query}`)
      return
    }

    navigate(`/categoria/${encodeURIComponent(nuevaCategoria)}${query}`)
  }

  const limpiarFiltros = () => {
    setBusqueda('')
    setOrden('destacados')
    navigate('/')
  }

  const hayFiltrosActivos =
    busquedaUrl.trim().length > 0 ||
    categoria !== 'Todas' ||
    orden !== 'destacados'

  return (
    <main>
      <Header alAbrirCarrito={alAbrirCarrito} />

      <BarraFiltros
        busqueda={busqueda}
        alCambiarBusqueda={setBusqueda}
        categoriaSeleccionada={categoria}
        alCambiarCategoria={cambiarCategoria}
        ordenSeleccionado={orden}
        alCambiarOrden={setOrden}
      />

      {isLoading && (
        <section
          aria-busy="true"
          aria-label="Cargando postres"
          className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: CANTIDAD_SKELETONS }).map((_, indice) => (
            <ProductCardSkeleton key={indice} />
          ))}
        </section>
      )}

      {!isLoading && isError && (
        <EstadoError alReintentar={() => void refetch()} />
      )}

      {!isLoading && !isError && productos.length === 0 && (
        <EstadoSinResultados
          busqueda={busquedaUrl}
          categoria={categoria}
          alLimpiarFiltros={limpiarFiltros}
        />
      )}

      {!isLoading && !isError && productos.length > 0 && (
        <>
          {hayFiltrosActivos && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-rose-500">
              <div className="flex flex-wrap items-center gap-2">
                <p>
                  Mostrando {productos.length}{' '}
                  {productos.length === 1 ? 'postre' : 'postres'}
                </p>
                {categoria !== 'Todas' && (
                  <Badge variante="suave">{categoria}</Badge>
                )}
              </div>

              <button
                type="button"
                onClick={limpiarFiltros}
                className="cursor-pointer font-semibold text-red transition-colors hover:text-red-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          <section
            aria-label="Catálogo de postres"
            className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {productos.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </section>
        </>
      )}
    </main>
  )
}

export default CatalogoPage
