import type { ReactNode, SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode
}

function Select({ className = '', children, ...props }: SelectProps) {
  return (
    <select
      className={`w-full cursor-pointer rounded-full border border-rose-300 bg-white px-4 py-2.5 text-sm font-semibold text-rose-900 transition-colors hover:border-red focus:border-red focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}

export default Select
