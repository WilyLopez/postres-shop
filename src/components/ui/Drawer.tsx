import { useEffect } from 'react'
import type { ReactNode } from 'react'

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
  useEffect(() => {
    if (!estaAbierto) {
      return
    }

    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const manejarTeclaEscape = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        alCerrar()
      }
    }

    window.addEventListener('keydown', manejarTeclaEscape)
    return () => {
      document.body.style.overflow = overflowAnterior
      window.removeEventListener('keydown', manejarTeclaEscape)
    }
  }, [estaAbierto, alCerrar])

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
