import { useQuery } from '@tanstack/react-query'
import { obtenerProductoPorId } from '../services/productosService'

export function useProductoDetalleQuery(id: string | undefined) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => obtenerProductoPorId(id ?? ''),
    enabled: Boolean(id),
    retry: false,
  })
}
