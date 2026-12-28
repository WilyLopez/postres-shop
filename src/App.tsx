import { useState } from 'react'
import CartDrawer from './components/carrito/CartDrawer'
import ConfirmOrderModal from './components/carrito/ConfirmOrderModal'
import Footer from './components/common/Footer'
import Header from './components/common/Header'
import ProductCard from './components/productos/ProductCard'
import { PRODUCTOS } from './data/productos'

function App() {
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [modalAbierto, setModalAbierto] = useState(false)

  const abrirModalConfirmacion = () => {
    setCarritoAbierto(false)
    setModalAbierto(true)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10 lg:py-20">
      <div className="flex flex-1 flex-col gap-8 lg:grid lg:grid-cols-[1fr_384px] lg:items-start">
        <main>
          <Header
            alAbrirCarrito={() => setCarritoAbierto(true)}
            alAbrirModal={abrirModalConfirmacion}
          />

          <section
            aria-label="Catálogo de postres"
            className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {PRODUCTOS.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </section>
        </main>

        <CartDrawer
          estaAbierto={carritoAbierto}
          alCerrar={() => setCarritoAbierto(false)}
          alAbrirModal={abrirModalConfirmacion}
        />
      </div>

      <Footer />

      <ConfirmOrderModal
        estaAbierto={modalAbierto}
        alCerrar={() => setModalAbierto(false)}
      />
    </div>
  )
}

export default App
