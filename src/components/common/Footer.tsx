import { Link } from 'react-router-dom'
import { CATEGORIAS_DESTACADAS } from '../../constants/categorias'
import Badge from '../ui/Badge'

function Footer() {
  return (
    <footer className="mt-16 border-t border-rose-100 pt-10 pb-6 text-sm text-rose-500">
      <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-rose-900">Postres Shop</p>
          <p className="mt-2 max-w-xs leading-relaxed">
            Repostería artesanal preparada al día con ingredientes frescos y recetas de autor.
          </p>
          <Badge variante="neutro" className="mt-4">
            Preparación artesanal diaria
          </Badge>
        </div>

        <div>
          <p className="mb-3 font-semibold text-rose-900">Explorar</p>
          <ul className="flex flex-col gap-2">
            <li>
              <Link
                to="/"
                className="transition-colors hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
              >
                Catálogo completo
              </Link>
            </li>
            {CATEGORIAS_DESTACADAS.map((categoria) => (
              <li key={categoria}>
                <Link
                  to={`/categoria/${encodeURIComponent(categoria)}`}
                  className="transition-colors hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  {categoria}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 font-semibold text-rose-900">Síguenos</p>
          <p className="mb-4 text-xs leading-relaxed">
            Descubre nuestras novedades de temporada y promociones semanales.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Postres Shop"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-300 bg-white text-rose-900 transition-colors hover:border-red hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook de Postres Shop"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-300 bg-white text-rose-900 transition-colors hover:border-red hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok de Postres Shop"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-300 bg-white text-rose-900 transition-colors hover:border-red hover:text-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-2 border-t border-rose-100 pt-6 text-xs sm:flex-row">
        <p>© 2026 Postres Shop. Todos los derechos reservados.</p>
        <p>Hecho con dedicación artesanal</p>
      </div>
    </footer>
  )
}

export default Footer
