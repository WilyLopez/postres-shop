export interface ImagenesProducto {
  movil: string
  tableta: string
  escritorio: string
  miniatura: string
}

export interface Producto {
  id: string | number
  nombre: string
  categoria: string
  precio: number
  descripcion?: string
  imagenes: ImagenesProducto
}
