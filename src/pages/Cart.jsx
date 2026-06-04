import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

/**
 * Cart page houses cart list summaries, quantity modifiers, tax/shipping totals,
 * and a checkout workflow.
 */
export default function Cart() {
  const { 
    cartItems, 
    cartTotal, 
    updateQuantity, 
    removeFromCart, 
    clearCart 
  } = useCart();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Shipping Calculations (Free shipping above $150, else $10 flat rate)
  const shippingThreshold = 150;
  const shippingCost = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 10.0;
  
  // Tax calculation (8% sales tax)
  const taxRate = 0.08;
  const taxCost = cartTotal * taxRate;
  
  // Final summary total
  const finalTotal = cartTotal + shippingCost + taxCost;

  // Checkout submission handler
  const handleCheckout = () => {
    // Generate a random mock order number
    const mockOrderNum = 'AU-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(mockOrderNum);
    setCheckoutSuccess(true);
    // Clear items in the cart
    clearCart();
  };

  // If order was successfully completed
  if (checkoutSuccess) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="cart-empty fade-in">
          <CheckCircle className="cart-empty-icon" size={64} color="var(--color-success)" strokeWidth={1.5} />
          <h2>Order Placed!</h2>
          <p style={{ margin: '16px 0', color: 'var(--color-secondary)' }}>
            Thank you for shopping with AURA. Your order <strong>{orderNumber}</strong> has been successfully placed. We've sent a receipt to your email address.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // If cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="cart-empty fade-in">
          <ShoppingBag className="cart-empty-icon" size={64} strokeWidth={1} />
          <h2>Your bag is empty</h2>
          <p>
            It looks like you haven't added any garments to your bag yet. Check out our latest arrivals to get started.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page fade-in">
      <div className="container cart-container">
        <header className="cart-header">
          <h1>Shopping Bag</h1>
        </header>

        {/* Layout Grid */}
        <div className="cart-layout">
          {/* Left panel: List of items */}
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                {/* Item Image */}
                <div className="cart-item-image-wrapper">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                </div>

                {/* Details */}
                <div className="cart-item-details">
                  <Link to={`/shop/${item.id}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  <span className="cart-item-meta">Category: {item.category}</span>
                  <span className="cart-item-price">${item.price.toFixed(2)}</span>
                </div>

                {/* Quantity Controls & Remove */}
                <div className="cart-item-actions">
                  <div className="cart-item-qty">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="cart-qty-btn"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="cart-qty-val">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="cart-qty-btn"
                      aria-label="Increase quantity"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <span className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="btn-remove-item"
                    title="Remove item"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right panel: Checkout summary card */}
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            
            {/* Subtotal */}
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            {/* Shipping */}
            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            {/* Taxes */}
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${taxCost.toFixed(2)}</span>
            </div>

            {/* Free Shipping Alert banner */}
            {shippingCost > 0 && (
              <div 
                style={{ 
                  fontSize: '0.75rem', 
                  backgroundColor: 'var(--color-bg-main)', 
                  border: '1px dashed var(--color-accent)', 
                  padding: '10px', 
                  color: 'var(--color-accent)',
                  textAlign: 'center', 
                  marginTop: '8px',
                  marginBottom: '16px' 
                }}
              >
                Add <strong>${(shippingThreshold - cartTotal).toFixed(2)}</strong> more for free shipping.
              </div>
            )}

            {/* Grand Total */}
            <div className="summary-row total">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            {/* Checkout Call to Action */}
            <button onClick={handleCheckout} className="btn btn-primary btn-checkout">
              Proceed to Checkout
              <ArrowRight size={14} style={{ marginLeft: '8px' }} />
            </button>

            <p className="summary-notes">
              Taxes and shipping are calculated at checkout. Backed by our 30-day wear-and-return policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
