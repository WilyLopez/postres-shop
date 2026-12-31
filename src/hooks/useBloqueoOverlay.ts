import { useEffect } from 'react'

export function useBloqueoOverlay(estaAbierto: boolean, alCerrar: () => void) {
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
}
