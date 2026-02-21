import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { isImageUrl } from '../data/products'
import './Cart.css'

export default function Cart() {
  const { items, count, total, updateQty, removeFromCart } = useCart()
  const { addToast } = useToast()

  if (count === 0) {
    return (
      <div className="cart-page section">
        <div className="container cart-empty">
          <h1>Your cart is empty</h1>
          <p>Add some Ayurvedic goodness from our products.</p>
          <Link to="/products" className="btn btn-primary">Shop products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page section">
      <div className="container">
        <h1 className="cart-title">Shopping cart</h1>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item__image">
                  {isImageUrl(item.image) ? (
                    <img src={item.image} alt={item.name} className="cart-item__img" />
                  ) : (
                    <span className="cart-item__emoji">{item.image}</span>
                  )}
                </div>
                <div className="cart-item__details">
                  <h3><Link to={`/products/${item.id}`}>{item.name}</Link></h3>
                  <p className="cart-item__price">₹{item.price} each</p>
                  <div className="cart-item__actions">
                    <div className="qty-selector">
                      <button type="button" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button type="button" className="cart-item__remove" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item__total">₹{item.price * item.qty}</div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="cart-summary__inner">
              <h3>Summary</h3>
              <div className="cart-summary__row">
                <span>Subtotal ({count} items)</span>
                <span>₹{total}</span>
              </div>
              <p className="cart-summary__note">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                className="btn btn-primary cart-summary__checkout"
                onClick={() => addToast('Checkout will be available soon. Thank you!')}
              >
                Proceed to checkout
              </button>
              <Link to="/products" className="cart-summary__continue">Continue shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
