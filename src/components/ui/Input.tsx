import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  iconoIzquierda?: ReactNode
  accionDerecha?: ReactNode
}

function Input({
  iconoIzquierda,
  accionDerecha,
  className = '',
  ...props
}: InputProps) {
  const paddingIzquierdo = iconoIzquierda ? 'pl-10' : 'pl-5'
  const paddingDerecho = accionDerecha ? 'pr-10' : 'pr-5'

  return (
    <div className="relative w-full">
      {iconoIzquierda && (
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-rose-400">
          {iconoIzquierda}
        </span>
      )}

      <input
        className={`w-full rounded-full border border-rose-300 bg-white py-2.5 text-sm text-rose-900 placeholder:text-rose-400 focus:border-red focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:cursor-not-allowed disabled:opacity-50 ${paddingIzquierdo} ${paddingDerecho} ${className}`}
        {...props}
      />

      {accionDerecha && (
        <span className="absolute top-1/2 right-3 -translate-y-1/2">
          {accionDerecha}
        </span>
      )}
    </div>
  )
}

export default Input
