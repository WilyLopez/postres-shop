import type { HTMLAttributes, ReactNode } from 'react'

type VarianteBadge = 'suave' | 'acento' | 'neutro'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variante?: VarianteBadge
  children: ReactNode
}

const CLASES_VARIANTE: Record<VarianteBadge, string> = {
  suave: 'bg-rose-100 text-red',
  acento: 'bg-red text-white',
  neutro: 'bg-rose-100 text-rose-500',
}

function Badge({
  variante = 'suave',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${CLASES_VARIANTE[variante]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
