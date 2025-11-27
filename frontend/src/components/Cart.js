import React from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

function Cart({ cart, onUpdateQuantity, onRemoveItem, onClose }) {
  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-overlay" onClick={onClose}>
        <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
          <div className="cart-header">
            <h2>🛒 Your Cart</h2>
            <button className="btn-close" onClick={onClose}>✕</button>
          </div>
          <div className="cart-empty">
            <p>Your cart is empty</p>
            <p className="empty-hint">Start scanning or searching for products!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 Your Cart ({cart.items.length} items)</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId} className="cart-item">
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-price">${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button 
                    onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                    className="btn-quantity"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                    className="btn-quantity"
                  >
                    +
                  </button>
                </div>
                <p className="item-subtotal">${item.subtotal.toFixed(2)}</p>
                <button 
                  onClick={() => onRemoveItem(item.productId)}
                  className="btn-remove"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span className="total-amount">${cart.total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-checkout" onClick={onClose}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
