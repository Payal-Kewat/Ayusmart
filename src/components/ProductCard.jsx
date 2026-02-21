import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { useQuickView } from '../context/QuickViewContext'
import { isImageUrl } from '../data/products'
import './ProductCard.css'

export default function ProductCard({ product, compact }) {
  const [imgError, setImgError] = useState(false)
  const { addToCart } = useCart()
  const { isInWishlist, toggle } = useWishlist()
  const { addToast } = useToast()
  const { openQuickView } = useQuickView()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    addToast('Added to cart')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggle(product.id)
    addToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist')
  }

  return (
    <article className={`product-card ${compact ? 'product-card--compact' : ''}`}>
      <div className="product-card__image-wrap">
        <Link to={`/products/${product.id}`} className="product-card__image">
          {isImageUrl(product.image) && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="product-card__img"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="product-card__emoji">{product.image?.length === 1 ? product.image : '🌿'}</span>
          )}
        </Link>
        <div className="product-card__overlay">
          <button
            type="button"
            className={`product-card__wishlist ${isInWishlist(product.id) ? 'is-active' : ''}`}
            onClick={handleWishlist}
            aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            ♥
          </button>
          <button
            type="button"
            className="product-card__quickview"
            onClick={() => openQuickView(product)}
          >
            Quick view
          </button>
        </div>
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card__meta">
          <span className="product-card__rating">★ {product.rating}</span>
          <span className="product-card__price">₹{product.price}</span>
        </div>
        {!compact && (
          <p className="product-card__desc">{product.description}</p>
        )}
        <div className="product-card__actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddToCart}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
