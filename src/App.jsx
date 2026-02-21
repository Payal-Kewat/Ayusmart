import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import QuickView from './components/QuickView'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Consultation from './pages/Consultation'
import Cart from './pages/Cart'
import HealthWealth from './pages/HealthWealth'
import AboutUs from './pages/AboutUs'
import NotFound from './pages/NotFound'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { WishlistProvider } from './context/WishlistContext'
import { QuickViewProvider, useQuickView } from './context/QuickViewContext'
import { AuthModalProvider } from './context/AuthModalContext'
import AuthModal from './components/AuthModal'

function QuickViewGate() {
  const { product, closeQuickView } = useQuickView()
  if (!product) return null
  return <QuickView product={product} onClose={closeQuickView} />
}

export default function App() {
  return (
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>
          <AuthModalProvider>
            <QuickViewProvider>
              <div className="app">
                <Header />
                <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/consultation" element={<Consultation />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/health-wealth" element={<HealthWealth />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
                <QuickViewGate />
                <AuthModal />
              </div>
            </QuickViewProvider>
          </AuthModalProvider>
        </CartProvider>
      </WishlistProvider>
    </ToastProvider>
  )
}
