export interface ImagenesProducto {
  movil: string
  tableta: string
  escritorio: string
  miniatura: string
}

export interface Producto {
  id: number
  nombre: string
  categoria: string
  precio: number
  imagenes: ImagenesProducto
}
