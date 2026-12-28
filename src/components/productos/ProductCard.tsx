import type { Producto } from '../../types/producto'
import { formatearPrecio } from '../../utils/moneda'
import QuantityStepper from './QuantityStepper'

interface ProductCardProps {
  producto: Producto
}

function ProductCard({ producto }: ProductCardProps) {
  const precioFormateado = formatearPrecio(producto.precio)

  return (
    <article className="group flex flex-col">
      <div className="relative mb-9">
        <picture>
          <source media="(min-width: 1024px)" srcSet={producto.imagenes.escritorio} />
          <source media="(min-width: 640px)" srcSet={producto.imagenes.tableta} />
          <img
            src={producto.imagenes.movil}
            alt={producto.nombre}
            decoding="async"
            className="aspect-[3/2] w-full rounded-lg object-cover ring-2 ring-transparent transition-all duration-200 group-hover:ring-red/30 lg:aspect-square"
          />
        </picture>

        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
          <QuantityStepper nombreProducto={producto.nombre} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-normal text-rose-500">
          {producto.categoria}
        </span>
        <h2 className="text-base font-semibold text-rose-900">
          {producto.nombre}
        </h2>
        <p className="text-base font-semibold text-red">{precioFormateado}</p>
      </div>
    </article>
  )
}

export default ProductCard
