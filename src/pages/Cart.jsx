import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page" style={{ paddingTop: 'var(--header-height)' }}>
        <div className="container cart-container empty-cart">
          <div className="empty-state">
            <h2>Your cart is empty.</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="btn btn-primary mt-4">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page" style={{ paddingTop: 'var(--header-height)' }}>
      <div className="container cart-container">
        <h1 className="section-title">Shopping Cart</h1>
        <p className="section-subtitle">You have {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart.</p>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <Link to={`/products/${item.id}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>
                
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                  </div>
                  <div className="cart-item-total">
                    ₹{item.price * item.quantity}
                  </div>
                  <button 
                    className="remove-btn" 
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <button className="btn btn-primary checkout-btn">
              Proceed to Checkout <ArrowRight size={18} />
            </button>
            <p className="checkout-note">This is a demo store. Checkout is disabled.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
