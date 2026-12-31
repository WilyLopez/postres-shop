import Button from '../ui/Button'

interface EstadoSinResultadosProps {
  busqueda?: string
  categoria?: string
  alLimpiarFiltros: () => void
}

function EstadoSinResultados({
  busqueda = '',
  categoria = 'Todas',
  alLimpiarFiltros,
}: EstadoSinResultadosProps) {
  const hayBusqueda = busqueda.trim().length > 0
  const hayCategoria = categoria !== 'Todas'

  let descripcion = 'No encontramos postres disponibles con los filtros actuales.'
  if (hayBusqueda && hayCategoria) {
    descripcion = `No encontramos postres que coincidan con "${busqueda.trim()}" en la categoría ${categoria}.`
  } else if (hayBusqueda) {
    descripcion = `No encontramos postres que coincidan con "${busqueda.trim()}".`
  } else if (hayCategoria) {
    descripcion = `Por el momento no hay postres disponibles en la categoría ${categoria}.`
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-rose-100 bg-white px-6 py-12 text-center">
      <img
        src="/assets/images/illustration-empty-cart.svg"
        alt=""
        aria-hidden="true"
        className="mb-4 h-24 w-24 opacity-80"
      />
      <p className="mb-2 text-lg font-bold text-rose-900">
        No encontramos lo que buscabas
      </p>
      <p className="mb-6 max-w-md text-sm text-rose-500">{descripcion}</p>
      <Button variante="secundario" tamano="md" onClick={alLimpiarFiltros}>
        Ver todo el catálogo
      </Button>
    </div>
  )
}

export default EstadoSinResultados
