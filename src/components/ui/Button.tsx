import type { ButtonHTMLAttributes, ReactNode } from 'react'

type VarianteBoton = 'primario' | 'secundario' | 'contorno'
type TamanoBoton = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBoton
  tamano?: TamanoBoton
  children: ReactNode
}

const CLASES_VARIANTE: Record<VarianteBoton, string> = {
  primario:
    'bg-red text-white hover:bg-red-oscuro focus-visible:outline-red',
  secundario:
    'border border-rose-400 bg-white text-rose-900 hover:border-red hover:text-red focus-visible:outline-red',
  contorno:
    'border border-rose-300 bg-rose-50 text-rose-900 hover:border-red hover:text-red focus-visible:outline-red',
}

const CLASES_TAMANO: Record<TamanoBoton, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

function Button({
  variante = 'primario',
  tamano = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${CLASES_VARIANTE[variante]} ${CLASES_TAMANO[tamano]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
