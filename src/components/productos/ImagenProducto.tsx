import type { ImagenesProducto } from '../../types/producto'

interface ImagenProductoProps {
  imagenes: ImagenesProducto
  alt: string
  className?: string
}

function ImagenProducto({
  imagenes,
  alt,
  className = '',
}: ImagenProductoProps) {
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={imagenes.escritorio} />
      <source media="(min-width: 640px)" srcSet={imagenes.tableta} />
      <img
        src={imagenes.movil}
        alt={alt}
        decoding="async"
        className={className}
      />
    </picture>
  )
}

export default ImagenProducto
