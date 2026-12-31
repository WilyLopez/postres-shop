import BotonCarritoMovil from '../carrito/BotonCarritoMovil'
import Badge from '../ui/Badge'

interface HeaderProps {
  alAbrirCarrito: () => void
}

function Header({ alAbrirCarrito }: HeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-rose-100 pb-6">
      <div>
        <Badge variante="suave" className="mb-2">
          Repostería artesanal
        </Badge>
        <h1 className="text-[2.5rem] leading-tight font-bold text-rose-900">
          Postres
        </h1>
        <p className="mt-1 text-sm text-rose-500">
          Elige tu favorito, preparado cada día con ingredientes seleccionados.
        </p>
      </div>

      <BotonCarritoMovil alAbrirCarrito={alAbrirCarrito} />
    </header>
  )
}

export default Header
