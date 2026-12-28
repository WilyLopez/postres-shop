import { useEffect } from 'react'
import type { ReactNode } from 'react'

interface ModalProps {
  estaAbierto: boolean
  alCerrar: () => void
  tituloId: string
  etiquetaCierre?: string
  children: ReactNode
}

function Modal({
  estaAbierto,
  alCerrar,
  tituloId,
  etiquetaCierre = 'Cerrar modal',
  children,
}: ModalProps) {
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
      aria-labelledby={tituloId}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
    >
      <button
        type="button"
        aria-label={etiquetaCierre}
        onClick={alCerrar}
        className="fixed inset-0 cursor-default"
      />

      <div className="relative z-10 w-full rounded-t-2xl bg-white p-6 shadow-xl sm:max-w-lg sm:rounded-xl sm:p-8">
        {children}
      </div>
    </div>
  )
}

export default Modal
