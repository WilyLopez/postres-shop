import { useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import CartDrawer from '../components/carrito/CartDrawer'
import ConfirmOrderModal from '../components/carrito/ConfirmOrderModal'
import Footer from '../components/common/Footer'
import CatalogoPage from '../pages/CatalogoPage'
import DetalleProductoPage from '../pages/DetalleProductoPage'
import NoEncontradoPage from '../pages/NoEncontradoPage'

interface TiendaLayoutProps {
  carritoAbierto: boolean
  alCerrarCarrito: () => void
  modalAbierto: boolean
  alAbrirModal: () => void
  alCerrarModal: () => void
}

function TiendaLayout({
  carritoAbierto,
  alCerrarCarrito,
  modalAbierto,
  alAbrirModal,
  alCerrarModal,
}: TiendaLayoutProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10 lg:py-20">
      <div className="flex flex-1 flex-col gap-8 lg:grid lg:grid-cols-[1fr_384px] lg:items-start">
        <Outlet />

        <CartDrawer
          estaAbierto={carritoAbierto}
          alCerrar={alCerrarCarrito}
          alAbrirModal={alAbrirModal}
        />
      </div>

      <Footer />

      <ConfirmOrderModal
        estaAbierto={modalAbierto}
        alCerrar={alCerrarModal}
      />
    </div>
  )
}

function AppRoutes() {
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [modalAbierto, setModalAbierto] = useState(false)

  const abrirModalConfirmacion = () => {
    setCarritoAbierto(false)
    setModalAbierto(true)
  }

  const abrirCarrito = () => setCarritoAbierto(true)

  return (
    <Routes>
      <Route
        element={
          <TiendaLayout
            carritoAbierto={carritoAbierto}
            alCerrarCarrito={() => setCarritoAbierto(false)}
            modalAbierto={modalAbierto}
            alAbrirModal={abrirModalConfirmacion}
            alCerrarModal={() => setModalAbierto(false)}
          />
        }
      >
        <Route
          path="/"
          element={<CatalogoPage alAbrirCarrito={abrirCarrito} />}
        />
        <Route
          path="/categoria/:categoria"
          element={<CatalogoPage alAbrirCarrito={abrirCarrito} />}
        />
        <Route
          path="/producto/:id"
          element={<DetalleProductoPage alAbrirCarrito={abrirCarrito} />}
        />
      </Route>

      <Route path="*" element={<NoEncontradoPage />} />
    </Routes>
  )
}

export default AppRoutes
