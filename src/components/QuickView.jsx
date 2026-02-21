import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { Link } from 'react-router-dom'
import { isImageUrl } from '../data/products'
import './QuickView.css'

export default function QuickView({ product, onClose }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggle } = useWishlist()
  const { addToast } = useToast()
  if (!product) return null

  const handleAddToCart = () => {
    addToCart(product)
    addToast('Added to cart')
    onClose()
  }

  const handleWishlist = () => {
    toggle(product.id)
    addToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist')
  }

  return (
    <div className="quickview-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick view">
      <div className="quickview" onClick={e => e.stopPropagation()}>
        <button type="button" className="quickview__close" onClick={onClose} aria-label="Close">×</button>
        <div className="quickview__grid">
          <div className="quickview__image">
            {isImageUrl(product.image) ? (
              <img src={product.image} alt={product.name} className="quickview__img" />
            ) : (
              <span className="quickview__emoji">{product.image}</span>
            )}
          </div>
          <div className="quickview__body">
            <span className="quickview__category">{product.category}</span>
            <h2>{product.name}</h2>
            <p className="quickview__rating">★ {product.rating}</p>
            <p className="quickview__desc">{product.description}</p>
            <p className="quickview__price">₹{product.price}</p>
            <div className="quickview__actions">
              <button type="button" className="btn btn-primary" onClick={handleAddToCart}>Add to cart</button>
              <button
                type="button"
                className={`quickview__wishlist ${isInWishlist(product.id) ? 'is-active' : ''}`}
                onClick={handleWishlist}
                aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                ♥
              </button>
              <Link to={`/products/${product.id}`} className="btn btn-outline" onClick={onClose}>View full details</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
