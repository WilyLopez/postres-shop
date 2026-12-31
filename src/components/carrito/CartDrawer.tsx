import Button from '../ui/Button'
import Drawer from '../ui/Drawer'

interface CartDrawerProps {
  estaAbierto: boolean
  alCerrar: () => void
  alAbrirModal: () => void
}

function CartDrawer({
  estaAbierto,
  alCerrar,
  alAbrirModal,
}: CartDrawerProps) {
  const contenidoCarrito = (
    <div className="flex flex-col rounded-xl bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-red">Tu carrito (0)</h2>

        {estaAbierto && (
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar carrito"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rose-300 text-rose-500 transition-colors hover:border-rose-900 hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            <img
              src="/assets/images/icon-remove-item.svg"
              alt=""
              aria-hidden="true"
              className="h-3 w-3"
            />
          </button>
        )}
      </div>

      <div className="flex flex-col items-center py-6 text-center">
        <img
          src="/assets/images/illustration-empty-cart.svg"
          alt="Carrito vacío"
          className="mb-4 h-32 w-32"
        />
        <p className="text-sm font-semibold text-rose-500">
          Tus productos agregados aparecerán aquí
        </p>

        <Button
          variante="contorno"
          tamano="sm"
          onClick={alAbrirModal}
          className="mt-6 w-full py-2.5"
        >
          Vista previa de confirmación
        </Button>
      </div>
    </div>
  )

  return (
    <>
      <aside
        aria-label="Resumen del carrito"
        className="hidden w-full lg:sticky lg:top-8 lg:block"
      >
        {contenidoCarrito}
      </aside>

      <Drawer
        estaAbierto={estaAbierto}
        alCerrar={alCerrar}
        etiqueta="Carrito de compras"
        etiquetaCierre="Cerrar fondo del carrito"
      >
        {contenidoCarrito}
      </Drawer>
    </>
  )
}

export default CartDrawer
