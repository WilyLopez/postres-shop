import Button from '../ui/Button'

interface HeaderProps {
  alAbrirCarrito: () => void
  alAbrirModal: () => void
}

function Header({ alAbrirCarrito, alAbrirModal }: HeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-[2.5rem] leading-tight font-bold text-rose-900">
        Postres
      </h1>

      <div className="flex items-center gap-3">
        <Button variante="contorno" tamano="sm" onClick={alAbrirModal}>
          Ver confirmación
        </Button>

        <Button
          variante="secundario"
          tamano="sm"
          onClick={alAbrirCarrito}
          aria-label="Abrir carrito de compras"
        >
          <img
            src="/assets/images/icon-add-to-cart.svg"
            alt=""
            aria-hidden="true"
            className="h-5 w-5"
          />
          <span>Carrito (0)</span>
        </Button>
      </div>
    </header>
  )
}

export default Header
