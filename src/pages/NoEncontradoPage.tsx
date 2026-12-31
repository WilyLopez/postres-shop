import { Link } from 'react-router-dom'
import Badge from '../components/ui/Badge'

interface NoEncontradoPageProps {
  titulo?: string
  mensaje?: string
  pantallaCompleta?: boolean
}

function NoEncontradoPage({
  titulo = 'No encontramos esta página',
  mensaje = 'Es posible que el enlace esté desactualizado o que la página haya cambiado de lugar.',
  pantallaCompleta = true,
}: NoEncontradoPageProps) {
  const contenido = (
    <div className="flex w-full max-w-lg flex-col items-center justify-center rounded-2xl bg-white px-6 py-16 text-center shadow-xs">
      <Badge variante="suave" className="mb-4 px-4 py-1.5 text-sm font-bold">
        Error 404
      </Badge>
      <h1 className="mb-3 text-2xl font-bold text-rose-900">{titulo}</h1>
      <p className="mb-8 max-w-md text-sm leading-relaxed text-rose-500">
        {mensaje}
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-full bg-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
      >
        Volver al catálogo
      </Link>
    </div>
  )

  if (!pantallaCompleta) {
    return <main className="flex justify-center">{contenido}</main>
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      {contenido}
    </main>
  )
}

export default NoEncontradoPage
