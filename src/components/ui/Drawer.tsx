import type { ReactNode } from 'react'
import { useBloqueoOverlay } from '../../hooks/useBloqueoOverlay'

interface DrawerProps {
  estaAbierto: boolean
  alCerrar: () => void
  etiqueta: string
  etiquetaCierre?: string
  children: ReactNode
}

function Drawer({
  estaAbierto,
  alCerrar,
  etiqueta,
  etiquetaCierre = 'Cerrar panel',
  children,
}: DrawerProps) {
  useBloqueoOverlay(estaAbierto, alCerrar)

  if (!estaAbierto) {
    return null
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={etiqueta}
      className="fixed inset-0 z-40 flex justify-end bg-black/50"
    >
      <button
        type="button"
        aria-label={etiquetaCierre}
        onClick={alCerrar}
        className="flex-1 cursor-default"
      />
      <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  )
}

export default Drawer
