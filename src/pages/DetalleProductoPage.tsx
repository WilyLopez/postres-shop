import { AxiosError } from 'axios'
import { Link, useParams } from 'react-router-dom'
import BotonCarritoMovil from '../components/carrito/BotonCarritoMovil'
import EstadoError from '../components/common/EstadoError'
import ImagenProducto from '../components/productos/ImagenProducto'
import QuantityStepper from '../components/productos/QuantityStepper'
import Badge from '../components/ui/Badge'
import Skeleton from '../components/ui/Skeleton'
import { useProductoDetalleQuery } from '../hooks/useProductoDetalleQuery'
import { formatearPrecio } from '../utils/moneda'
import NoEncontradoPage from './NoEncontradoPage'

interface DetalleProductoPageProps {
  alAbrirCarrito: () => void
}

function IconoFlechaIzquierda() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function DetalleProductoPage({ alAbrirCarrito }: DetalleProductoPageProps) {
  const { id } = useParams<{ id: string }>()
  const {
    data: producto,
    isLoading,
    isError,
    error,
    refetch,
  } = useProductoDetalleQuery(id)

  const barraSuperior = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-rose-900 transition-colors hover:border-red hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
      >
        <IconoFlechaIzquierda />
        <span>Volver al catálogo</span>
      </Link>

      <BotonCarritoMovil alAbrirCarrito={alAbrirCarrito} />
    </div>
  )

  if (isLoading) {
    return (
      <main aria-busy="true" aria-label="Cargando detalle del postre">
        {barraSuperior}
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-6 md:grid-cols-2 md:p-8">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="flex flex-col justify-center gap-4">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-11 w-44 rounded-full" />
          </div>
        </div>
      </main>
    )
  }

  const esNoEncontrado =
    error instanceof AxiosError && error.response?.status === 404

  if (esNoEncontrado) {
    return (
      <NoEncontradoPage
        titulo="Postre no encontrado"
        mensaje="El producto que buscas no existe o fue retirado del catálogo."
        pantallaCompleta={false}
      />
    )
  }

  if (isError || !producto) {
    return (
      <main>
        {barraSuperior}
        <EstadoError alReintentar={() => void refetch()} />
      </main>
    )
  }

  return (
    <main>
      {barraSuperior}

      <nav
        aria-label="Ruta de navegación"
        className="mb-4 flex flex-wrap items-center gap-2 text-xs text-rose-500"
      >
        <Link to="/" className="transition-colors hover:text-red">
          Postres
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/categoria/${encodeURIComponent(producto.categoria)}`}
          className="transition-colors hover:text-red"
        >
          {producto.categoria}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-rose-900">{producto.nombre}</span>
      </nav>

      <article className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-6 shadow-xs md:grid-cols-2 md:p-8">
        <ImagenProducto
          imagenes={producto.imagenes}
          alt={producto.nombre}
          className="aspect-square w-full rounded-xl object-cover"
        />

        <div className="flex flex-col justify-center">
          <Link
            to={`/categoria/${encodeURIComponent(producto.categoria)}`}
            className="mb-3 w-fit rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            <Badge
              variante="neutro"
              className="transition-colors hover:bg-red hover:text-white"
            >
              {producto.categoria}
            </Badge>
          </Link>

          <h1 className="mb-2 text-3xl font-bold text-rose-900">
            {producto.nombre}
          </h1>

          <p className="mb-5 text-2xl font-bold text-red">
            {formatearPrecio(producto.precio)}
          </p>

          {producto.descripcion && (
            <p className="mb-6 text-base leading-relaxed text-rose-500">
              {producto.descripcion}
            </p>
          )}

          <div className="border-t border-rose-100 pt-6">
            <div className="w-fit">
              <QuantityStepper nombreProducto={producto.nombre} />
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}

export default DetalleProductoPage
