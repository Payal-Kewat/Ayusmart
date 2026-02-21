import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuthModal } from '../context/AuthModalContext'
import './Header.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/health-wealth', label: 'Health & Wealth' },
  { to: '/consultation', label: 'Consultation' },
]

export default function Header() {
  const { count } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { openAuthModal } = useAuthModal()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">☸</span>
          <span>Ayusmart</span>
        </Link>
        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={location.pathname === to ? 'nav__link nav__link--active' : 'nav__link'}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
          <button type="button" className="nav__link nav__link--btn" onClick={() => { openAuthModal('login'); closeMenu(); }}>
            Login
          </button>
          <Link to="/cart" className="nav__link cart-link" onClick={closeMenu} aria-label="Cart">
            <span className="cart-icon" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </span>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          {wishlistCount > 0 && (
            <Link to="/products" className="nav__link wishlist-link" onClick={closeMenu}>
              Wishlist <span className="wishlist-badge">{wishlistCount}</span>
            </Link>
          )}
        </nav>
        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'nav-toggle--open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
