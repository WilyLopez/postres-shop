import Button from '../ui/Button'

interface BotonCarritoMovilProps {
  alAbrirCarrito: () => void
  cantidad?: number
}

function BotonCarritoMovil({
  alAbrirCarrito,
  cantidad = 0,
}: BotonCarritoMovilProps) {
  return (
    <Button
      variante="secundario"
      tamano="sm"
      onClick={alAbrirCarrito}
      aria-label="Abrir carrito de compras"
      className="lg:hidden"
    >
      <img
        src="/assets/images/icon-add-to-cart.svg"
        alt=""
        aria-hidden="true"
        className="h-5 w-5"
      />
      <span>Carrito ({cantidad})</span>
    </Button>
  )
}

export default BotonCarritoMovil
