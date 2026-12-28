import Button from '../ui/Button'
import Modal from '../ui/Modal'
import { formatearPrecio } from '../../utils/moneda'

interface ConfirmOrderModalProps {
  estaAbierto: boolean
  alCerrar: () => void
}

function ConfirmOrderModal({
  estaAbierto,
  alCerrar,
}: ConfirmOrderModalProps) {
  return (
    <Modal
      estaAbierto={estaAbierto}
      alCerrar={alCerrar}
      tituloId="titulo-orden-confirmada"
      etiquetaCierre="Cerrar modal de confirmación"
    >
      <img
        src="/assets/images/icon-order-confirmed.svg"
        alt=""
        aria-hidden="true"
        className="mb-6 h-12 w-12"
      />

      <h2
        id="titulo-orden-confirmada"
        className="mb-2 text-4xl leading-tight font-bold text-rose-900"
      >
        Orden confirmada
      </h2>
      <p className="mb-6 text-base text-rose-500">
        ¡Esperamos que disfrutes tu pedido!
      </p>

      <div className="mb-6 rounded-lg bg-rose-50 p-5">
        <div className="flex items-center justify-between border-b border-rose-100 pb-4">
          <div className="flex items-center gap-4">
            <img
              src="/assets/images/image-tiramisu-thumbnail.jpg"
              alt="Tiramisú clásico"
              className="h-12 w-12 rounded object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-rose-900">
                Tiramisú clásico
              </p>
              <div className="mt-1 flex items-center gap-3 text-sm">
                <span className="font-semibold text-red">1x</span>
                <span className="text-rose-500">@ {formatearPrecio(5.5)}</span>
              </div>
            </div>
          </div>
          <span className="text-base font-semibold text-rose-900">
            {formatearPrecio(5.5)}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-rose-900">Total de la orden</span>
          <span className="text-2xl font-bold text-rose-900">
            {formatearPrecio(5.5)}
          </span>
        </div>
      </div>

      <Button
        variante="primario"
        tamano="lg"
        onClick={alCerrar}
        className="w-full"
      >
        Iniciar nueva orden
      </Button>
    </Modal>
  )
}

export default ConfirmOrderModal
