import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Checkout.css';

function Checkout({ cart, cartId, onCheckoutComplete }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      const response = await axios.post(`/api/cart/${cartId}/checkout`, {
        paymentMethod
      });

      setOrderDetails(response.data.order);
      setOrderComplete(true);
      
      setTimeout(() => {
        onCheckoutComplete();
        navigate('/');
      }, 3000);
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before checking out.</p>
          <button onClick={() => navigate('/')} className="btn-continue-shopping">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete && orderDetails) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <div className="success-icon">✅</div>
          <h2>Order Complete!</h2>
          <p className="order-id">Order ID: {orderDetails.orderId}</p>
          <p className="success-message">
            Thank you for shopping with SuperMart! You'll be redirected shortly.
          </p>
          <div className="order-summary">
            <h3>Order Summary</h3>
            <p><strong>Total Paid:</strong> ${orderDetails.total.toFixed(2)}</p>
            <p><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>
            <p><strong>Items:</strong> {orderDetails.items.length}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-panel">
        <h2>💳 Checkout</h2>
        
        <div className="checkout-content">
          <div className="order-summary-section">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cart.items.map(item => (
                <div key={item.productId} className="summary-item">
                  <div>
                    <p className="item-name">{item.name}</p>
                    <p className="item-quantity">Qty: {item.quantity}</p>
                  </div>
                  <p className="item-price">${item.subtotal.toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span className="total-amount">${cart.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="payment-section">
            <h3>Payment Method</h3>
            <form onSubmit={handleCheckout}>
              <div className="payment-options">
                <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💳 Credit/Debit Card</span>
                </label>
                
                <label className={`payment-option ${paymentMethod === 'cash' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💵 Cash at Exit</span>
                </label>

                <label className={`payment-option ${paymentMethod === 'mobile' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="mobile"
                    checked={paymentMethod === 'mobile'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>📱 Mobile Payment</span>
                </label>
              </div>

              <div className="checkout-info">
                <p>✓ Secure payment processing</p>
                <p>✓ Order ready at exit counter</p>
                <p>✓ Thank you for shopping with us!</p>
              </div>

              <div className="checkout-actions">
                <button 
                  type="button" 
                  onClick={() => navigate('/')} 
                  className="btn-back"
                  disabled={processing}
                >
                  ← Back to Shopping
                </button>
                <button 
                  type="submit" 
                  className="btn-pay"
                  disabled={processing}
                >
                  {processing ? 'Processing...' : `Pay $${cart.total.toFixed(2)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
