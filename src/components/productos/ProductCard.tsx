import { Link } from 'react-router-dom'
import type { Producto } from '../../types/producto'
import { formatearPrecio } from '../../utils/moneda'
import ImagenProducto from './ImagenProducto'
import QuantityStepper from './QuantityStepper'

interface ProductCardProps {
  producto: Producto
}

function ProductCard({ producto }: ProductCardProps) {
  const precioFormateado = formatearPrecio(producto.precio)
  const rutaDetalle = `/producto/${producto.id}`

  return (
    <article className="group flex flex-col">
      <div className="relative mb-9">
        <Link
          to={rutaDetalle}
          className="relative block overflow-hidden rounded-lg ring-2 ring-transparent transition-all duration-200 group-hover:ring-red/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          <ImagenProducto
            imagenes={producto.imagenes}
            alt={producto.nombre}
            className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] lg:aspect-square"
          />
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-900 opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            Ver detalle
          </span>
        </Link>

        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
          <QuantityStepper nombreProducto={producto.nombre} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Link
          to={`/categoria/${encodeURIComponent(producto.categoria)}`}
          className="w-fit rounded text-sm font-normal text-rose-500 transition-colors hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          {producto.categoria}
        </Link>
        <Link
          to={rutaDetalle}
          className="w-fit rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          <h2 className="text-base font-semibold text-rose-900 transition-colors group-hover:text-red">
            {producto.nombre}
          </h2>
        </Link>
        <p className="text-base font-semibold text-red">{precioFormateado}</p>
      </div>
    </article>
  )
}

export default ProductCard
