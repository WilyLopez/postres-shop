import { CATEGORIAS_DISPONIBLES } from '../../constants/categorias'
import type { OrdenProductos } from '../../services/productosService'
import Input from '../ui/Input'
import Select from '../ui/Select'

interface BarraFiltrosProps {
  busqueda: string
  alCambiarBusqueda: (valor: string) => void
  categoriaSeleccionada: string
  alCambiarCategoria: (categoria: string) => void
  ordenSeleccionado: OrdenProductos
  alCambiarOrden: (orden: OrdenProductos) => void
}

function BarraFiltros({
  busqueda,
  alCambiarBusqueda,
  categoriaSeleccionada,
  alCambiarCategoria,
  ordenSeleccionado,
  alCambiarOrden,
}: BarraFiltrosProps) {
  const iconoBuscar = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
        clipRule="evenodd"
      />
    </svg>
  )

  const botonLimpiar =
    busqueda.length > 0 ? (
      <button
        type="button"
        onClick={() => alCambiarBusqueda('')}
        aria-label="Limpiar búsqueda"
        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-rose-400 transition-colors hover:bg-rose-100 hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
        </svg>
      </button>
    ) : undefined

  return (
    <section
      aria-label="Búsqueda y filtros de postres"
      className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <div className="flex-1">
        <label htmlFor="buscador-postres" className="sr-only">
          Buscar postres por nombre, categoría o ingrediente
        </label>
        <Input
          id="buscador-postres"
          type="text"
          value={busqueda}
          onChange={(evento) => alCambiarBusqueda(evento.target.value)}
          placeholder="Buscar por nombre, categoría o ingrediente..."
          iconoIzquierda={iconoBuscar}
          accionDerecha={botonLimpiar}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="sm:w-48">
          <label htmlFor="filtro-categoria" className="sr-only">
            Filtrar por categoría
          </label>
          <Select
            id="filtro-categoria"
            value={categoriaSeleccionada}
            onChange={(evento) => alCambiarCategoria(evento.target.value)}
          >
            {CATEGORIAS_DISPONIBLES.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria === 'Todas' ? 'Todas las categorías' : categoria}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:w-44">
          <label htmlFor="orden-postres" className="sr-only">
            Ordenar postres
          </label>
          <Select
            id="orden-postres"
            value={ordenSeleccionado}
            onChange={(evento) =>
              alCambiarOrden(evento.target.value as OrdenProductos)
            }
          >
            <option value="destacados">Orden: Destacados</option>
            <option value="precio-asc">Menor precio</option>
            <option value="precio-desc">Mayor precio</option>
            <option value="nombre-asc">Nombre (A–Z)</option>
          </Select>
        </div>
      </div>
    </section>
  )
}

export default BarraFiltros
