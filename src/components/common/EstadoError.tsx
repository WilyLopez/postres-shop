import Badge from '../ui/Badge'
import Button from '../ui/Button'

interface EstadoErrorProps {
  titulo?: string
  mensaje?: string
  alReintentar?: () => void
}

function EstadoError({
  titulo = 'No pudimos cargar los postres en este momento',
  mensaje = 'Parece que hubo un problema de conexión con la tienda. Por favor, intenta nuevamente en unos segundos.',
  alReintentar,
}: EstadoErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-xl border border-rose-300 bg-white px-6 py-12 text-center"
    >
      <Badge variante="suave" className="mb-3">
        Sin conexión
      </Badge>
      <p className="mb-2 text-lg font-bold text-rose-900">{titulo}</p>
      <p className="mb-6 max-w-md text-sm text-rose-500">{mensaje}</p>

      {alReintentar && (
        <Button variante="primario" tamano="md" onClick={alReintentar}>
          Intentar nuevamente
        </Button>
      )}
    </div>
  )
}

export default EstadoError
