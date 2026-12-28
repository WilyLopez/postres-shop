import Button from '../ui/Button'

interface QuantityStepperProps {
  nombreProducto: string
  estaActivo?: boolean
  cantidad?: number
}

function QuantityStepper({
  nombreProducto,
  estaActivo = false,
  cantidad = 1,
}: QuantityStepperProps) {
  if (estaActivo) {
    return (
      <div
        role="group"
        aria-label={`Cantidad de ${nombreProducto}`}
        className="flex min-w-40 items-center justify-between rounded-full bg-red px-3 py-2.5 text-sm font-semibold text-white shadow-xs"
      >
        <button
          type="button"
          aria-label={`Disminuir cantidad de ${nombreProducto}`}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-white transition-colors hover:bg-white hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="2"
            fill="none"
            viewBox="0 0 10 2"
            aria-hidden="true"
          >
            <path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
          </svg>
        </button>

        <span>{cantidad}</span>

        <button
          type="button"
          aria-label={`Aumentar cantidad de ${nombreProducto}`}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-white transition-colors hover:bg-white hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            fill="none"
            viewBox="0 0 10 10"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"
            />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <Button
      variante="secundario"
      tamano="md"
      aria-label={`Agregar ${nombreProducto} al carrito`}
      className="min-w-40 whitespace-nowrap shadow-xs"
    >
      <img
        src="/assets/images/icon-add-to-cart.svg"
        alt=""
        aria-hidden="true"
        className="h-5 w-5"
      />
      <span>Agregar al carrito</span>
    </Button>
  )
}

export default QuantityStepper
