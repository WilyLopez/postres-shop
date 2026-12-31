import { useQuery } from '@tanstack/react-query'
import {
  obtenerProductos,
  type FiltrosProductos,
} from '../services/productosService'

export function useProductosQuery(filtros: FiltrosProductos = {}) {
  const {
    busqueda = '',
    categoria = 'Todas',
    orden = 'destacados',
  } = filtros

  return useQuery({
    queryKey: ['products', { busqueda, categoria, orden }],
    queryFn: () => obtenerProductos({ busqueda, categoria, orden }),
  })
}
