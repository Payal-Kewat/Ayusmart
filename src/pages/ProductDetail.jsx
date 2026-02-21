import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { products, isImageUrl } from '../data/products'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { addToast } = useToast()
  const { isInWishlist, toggle } = useWishlist()
  const product = products.find(p => p.id === id)
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div className="container section">
        <p>Product not found.</p>
        <Link to="/products">Back to products</Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <div className="product-detail section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail__main">
          <div className="product-detail__image">
            {isImageUrl(product.image) ? (
              <img src={product.image} alt={product.name} className="product-detail__img" />
            ) : (
              <span className="product-detail__emoji">{product.image}</span>
            )}
          </div>
          <div className="product-detail__info">
            <span className="product-detail__category">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="product-detail__rating">★ {product.rating}</div>
            <p className="product-detail__description">{product.description}</p>
            <p className="product-detail__price">₹{product.price}</p>
            <div className="product-detail__actions">
              <div className="qty-selector">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product, qty)
                  addToast('Added to cart')
                }}
              >
                Add to cart
              </button>
              <button
                type="button"
                className={`product-detail__wishlist ${isInWishlist(product.id) ? 'is-active' : ''}`}
                onClick={() => {
                  toggle(product.id)
                  addToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist')
                }}
                aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                ♥ Wishlist
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related">
            <h2>You may also like</h2>
            <div className="related-grid">
              {related.map(p => (
                <Link key={p.id} to={`/products/${p.id}`} className="related-card">
                  {isImageUrl(p.image) ? (
                    <img src={p.image} alt={p.name} className="related-card__img" />
                  ) : (
                    <span className="related-card__emoji">{p.image}</span>
                  )}
                  <span className="related-card__name">{p.name}</span>
                  <span className="related-card__price">₹{p.price}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
