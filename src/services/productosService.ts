import type { Producto } from '../types/producto'
import { api, esperar } from './api'

export type OrdenProductos = 'destacados' | 'precio-asc' | 'precio-desc' | 'nombre-asc'

export interface FiltrosProductos {
  busqueda?: string
  categoria?: string
  orden?: OrdenProductos
}

function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function ordenarProductos(
  productos: Producto[],
  orden: OrdenProductos,
): Producto[] {
  if (orden === 'destacados') {
    return productos
  }

  return [...productos].sort((a, b) => {
    if (orden === 'precio-asc') {
      return a.precio - b.precio
    }
    if (orden === 'precio-desc') {
      return b.precio - a.precio
    }
    return a.nombre.localeCompare(b.nombre, 'es')
  })
}

export async function obtenerProductos(
  filtros: FiltrosProductos = {},
): Promise<Producto[]> {
  await esperar()

  const parametros: Record<string, string> = {}
  const categoriaLimpia = filtros.categoria?.trim()
  const orden = filtros.orden ?? 'destacados'

  if (categoriaLimpia && categoriaLimpia !== 'Todas') {
    parametros.categoria = categoriaLimpia
  }

  const respuesta = await api.get<Producto[]>('/products', {
    params: parametros,
  })

  const busquedaNormalizada = normalizarTexto(filtros.busqueda ?? '')
  if (!busquedaNormalizada) {
    return ordenarProductos(respuesta.data, orden)
  }

  const palabras = busquedaNormalizada.split(/\s+/)

  const coincidencias = respuesta.data.filter((producto) => {
    const contenidoBuscable = normalizarTexto(
      `${producto.nombre} ${producto.categoria} ${producto.descripcion ?? ''}`,
    )

    return palabras.every((palabra) => contenidoBuscable.includes(palabra))
  })

  if (orden !== 'destacados') {
    return ordenarProductos(coincidencias, orden)
  }

  return coincidencias.sort((a, b) => {
    const aEnNombre = normalizarTexto(a.nombre).includes(busquedaNormalizada)
    const bEnNombre = normalizarTexto(b.nombre).includes(busquedaNormalizada)
    if (aEnNombre === bEnNombre) return 0
    return aEnNombre ? -1 : 1
  })
}

export async function obtenerProductoPorId(id: string): Promise<Producto> {
  await esperar()
  const respuesta = await api.get<Producto>(`/products/${id}`)
  return respuesta.data
}
