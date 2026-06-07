import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  ShieldCheck, 
  CreditCard, 
  CheckCircle, 
  ShoppingBag, 
  MapPin, 
  ChevronRight,
  TrendingDown,
  Home,
  Sparkles
} from 'lucide-react';

export const CartCheckoutScreen: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartCount,
    user,
    setScreen,
    addToCart,
    removeFromCart,
    clearCart,
    deliveryMinutes,
    isSubscribed,
    setIsSubscribed,
    wheelDiscount,
    setWheelDiscount,
    toggleChat
  } = useApp();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'success'>('cart');
  const [loading, setLoading] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'gpay' | 'cod'>('gpay');

  const hasSubInCart = cart.some(item => item.product.id === 'sub-gold-membership');
  const tangibleTotal = hasSubInCart ? Math.max(0, cartTotal - 15) : cartTotal;

  const deliveryFee = (isSubscribed || hasSubInCart || cartTotal > 300) ? 0 : 25;
  const handlingFee = 5;
  const discount = Math.round(tangibleTotal * 0.08); // 8% local discount on products
  const wheelDiscountAmt = wheelDiscount > 0 ? Math.round(tangibleTotal * (wheelDiscount / 100)) : 0;
  const finalTotal = Math.max(0, cartTotal + deliveryFee + handlingFee - discount - wheelDiscountAmt);

  const handleCheckout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Activate subscription if purchased
      if (hasSubInCart) {
        setIsSubscribed(true);
      }
      setWheelDiscount(0); // Reset wheel discount after purchase
      setCheckoutStep('success');
    }, 1800);
  };

  const handleBackToShop = () => {
    if (checkoutStep === 'success') {
      clearCart();
    }
    setScreen('home');
  };

  if (checkoutStep === 'success') {
    return (
      <div className="checkout-success-container animate-fade-in">
        <div className="success-content animate-scale-in">
          <div className="success-badge">T</div>
          <div className="success-icon-wrapper">
            <CheckCircle size={64} className="success-tick-icon" />
          </div>
          <h2>Order Placed Successfully!</h2>
          <p className="order-id-label">ORDER ID: #TS-2026-98122</p>

          <div className="success-tracking-card glass">
            <div className="tracking-row">
              <MapPin size={18} className="track-icon" />
              <div>
                <h4>Delivery Address</h4>
                <p>{user?.address || '14, Luz Church Road, Mylapore'}</p>
              </div>
            </div>
            <div className="tracking-row highlight">
              <ShieldCheck size={18} className="track-icon" />
              <div>
                <h4>Guaranteed Delivery Time</h4>
                <p>Arriving in central Chennai within {deliveryMinutes} minutes!</p>
              </div>
            </div>
          </div>

          <p className="success-thank-you">
            Thank you for supporting **Thangam Stores**! Your neighborhood grocer is already packaging your fresh items.
          </p>

          <button className="btn-primary success-btn" onClick={handleBackToShop}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-screen-container animate-fade-in no-scrollbar">
      {/* Header */}
      <div className="cart-header glass">
        <button className="cart-back-btn" onClick={() => setScreen('home')}>
          <ArrowLeft size={20} />
        </button>
        <span className="cart-header-title">Checkout Basket</span>
        <div style={{ width: '36px' }}></div>
      </div>

      {/* Cart Scroll content */}
      <div className="cart-scroll-content no-scrollbar">
        {cart.length === 0 ? (
          <div className="empty-cart-state animate-scale-in">
            <ShoppingBag size={48} className="empty-bag-icon" />
            <h3>Your Basket is Empty</h3>
            <p>Explore Thangam Stores premium catalogs to add fresh groceries & provisions.</p>
            <button className="btn-primary empty-cart-btn" onClick={() => setScreen('home')}>
              Browse Categories
            </button>
          </div>
        ) : (
          <>
            {/* Delivery address banner */}
            <div className="cart-delivery-address-card glass">
              <div className="address-meta">
                <MapPin size={16} className="addr-pin" />
                <div>
                  <strong>Delivery to Home</strong>
                  <p>{user?.address || 'Mylapore, Chennai'}</p>
                </div>
              </div>
              <ChevronRight size={14} className="addr-arrow" />
            </div>

            {/* Cart Items List */}
            <div className="cart-items-section">
              <h3 className="cart-section-title">Items in Basket ({cartCount})</h3>
              <div className="cart-items-list">
                {cart.map((item) => (
                  <div key={item.product.id} className="cart-item-card animate-slide-up">
                    <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <h4>{item.product.name}</h4>
                      <span className="cart-item-weight">{item.product.weight}</span>
                      <div className="cart-item-pricing">
                        <span className="cart-item-price">₹{item.product.price}</span>
                        <span className="cart-item-strike">₹{item.product.originalPrice}</span>
                      </div>
                    </div>
                    
                    {/* Stepper controls */}
                    <div className="stepper-container cart-item-stepper">
                      <button className="stepper-btn" onClick={() => removeFromCart(item.product.id)}>
                        <Minus size={12} />
                      </button>
                      <span className="stepper-value">{item.quantity}</span>
                      <button className="stepper-btn" onClick={() => addToCart(item.product.id)}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Coupon / Savings Card */}
            <div className="cart-savings-card glass">
              <TrendingDown size={18} className="savings-icon" />
              <div>
                <h4>Local Shop Savings</h4>
                <p>Saved ₹{discount} with Thangam D2C Direct pricing!</p>
              </div>
              <span className="savings-badge">Saved</span>
            </div>

            {/* Bill Details */}
            <div className="bill-details-section">
              <h3 className="cart-section-title">Bill Summary</h3>
              <div className="bill-card glass">
                <div className="bill-row">
                  <span>Basket Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="bill-row">
                  <span>Delivery Charge</span>
                  <span className={deliveryFee === 0 ? 'free-green' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="bill-row">
                  <span>Handling & Packing Fee</span>
                  <span>₹{handlingFee}</span>
                </div>
                <div className="bill-row discount-row">
                  <span>Neighborhood Discount (8%)</span>
                  <span>-₹{discount}</span>
                </div>
                {wheelDiscountAmt > 0 && (
                  <div className="bill-row discount-row" style={{ color: '#0284c7' }}>
                    <span>IPL Wheel SIX Discount ({wheelDiscount}%)</span>
                    <span>-₹{wheelDiscountAmt}</span>
                  </div>
                )}
                <div className="bill-divider"></div>
                <div className="bill-row final-row">
                  <span>Total Amount Pay</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>
            </div>

            {/* Express Checkout section - ABOVE THE FOLD / PROMINENT */}
            <div className="express-checkout-section">
              <h3 className="cart-section-title">Express Payment Methods</h3>
              
              <div className="payment-options">
                {/* Google Pay Button - Premium Layout */}
                <button 
                  className={`payment-btn gpay-btn ${selectedPayment === 'gpay' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('gpay')}
                  disabled={loading}
                >
                  <div className="payment-select-dot"></div>
                  <div className="gpay-brand">
                    <span className="pay-txt">Pay with</span>
                    <span className="g-logo">G</span>
                    <span className="pay-logo">Pay</span>
                  </div>
                </button>

                {/* Cash on Delivery */}
                <button 
                  className={`payment-btn cod-btn ${selectedPayment === 'cod' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('cod')}
                  disabled={loading}
                >
                  <div className="payment-select-dot"></div>
                  <CreditCard size={16} />
                  <span>Cash on Delivery / UPI Scanner</span>
                </button>
              </div>
            </div>

            {/* Bottom spacer */}
            <div style={{ height: '150px' }}></div>
          </>
        )}
      </div>

      {/* Floating Bottom Action CTA */}
      {cart.length > 0 && (
        <div className="cart-bottom-cta-bar glass animate-slide-up">
          <div className="cta-total-info">
            <span className="cta-total-label">Grand Total</span>
            <span className="cta-total-val">₹{finalTotal}</span>
          </div>

          <button 
            className={`btn-accent cart-checkout-btn ${selectedPayment === 'gpay' ? 'gpay-themed' : ''}`} 
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? (
              <div className="spinner"></div>
            ) : selectedPayment === 'gpay' ? (
              <>
                Express GPay Checkout
              </>
            ) : (
              <>
                Place COD Order
              </>
            )}
          </button>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="bottom-nav-bar glass">
        <button className="nav-item" onClick={() => setScreen('home')}>
          <Home size={20} />
          <span>Home</span>
        </button>
        <button className="nav-item nav-ai-item" onClick={() => toggleChat(true)}>
          <div className="nav-ai-glow"></div>
          <Sparkles size={22} className="ai-icon" />
          <span>Ask AI Assistant</span>
        </button>
        <button className="nav-item cart-nav-item active" onClick={() => setScreen('cart')}>
          <div className="cart-badge-container">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge-dot">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
      </div>

      <style>{`
        .cart-screen-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #fbfbfa;
          height: 100%;
          position: relative;
        }

        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-light);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .cart-back-btn {
          background: transparent;
          border: none;
          color: var(--text-dark);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .cart-header-title {
          font-family: var(--font-title);
          font-size: 14px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .cart-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .empty-cart-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 60px 20px;
          gap: 12px;
        }

        .empty-bag-icon {
          color: var(--text-light);
          stroke-width: 1.5;
        }

        .empty-cart-state h3 {
          font-family: var(--font-title);
          font-size: 18px;
          font-weight: 700;
        }

        .empty-cart-state p {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.4;
          max-width: 240px;
        }

        .empty-cart-btn {
          margin-top: 8px;
        }

        .cart-delivery-address-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-medium);
          background: #ffffff;
        }

        .address-meta {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .addr-pin {
          color: var(--primary-color);
          margin-top: 2px;
        }

        .address-meta strong {
          font-family: var(--font-title);
          font-size: 12px;
          color: var(--text-dark);
        }

        .address-meta p {
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 1px;
        }

        .addr-arrow {
          color: var(--text-light);
        }

        .cart-section-title {
          font-family: var(--font-title);
          font-size: 13px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }

        .cart-items-section {
          display: flex;
          flex-direction: column;
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .cart-item-card {
          display: flex;
          align-items: center;
          background: #ffffff;
          padding: 12px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-light);
          gap: 12px;
        }

        .cart-item-img {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-sm);
          object-fit: cover;
        }

        .cart-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .cart-item-info h4 {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-dark);
          line-height: 1.3;
        }

        .cart-item-weight {
          font-size: 9px;
          color: var(--text-muted);
        }

        .cart-item-pricing {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-top: 2px;
        }

        .cart-item-price {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-dark);
        }

        .cart-item-strike {
          font-size: 9px;
          text-decoration: line-through;
          color: var(--text-light);
        }

        .cart-item-stepper {
          width: 90px;
          height: 32px;
        }

        .cart-savings-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: var(--radius-md);
          background: #e6f7e8;
          border: 1.5px solid #a3cfb5;
        }

        .savings-icon {
          color: #2e7d32;
        }

        .cart-savings-card h4 {
          font-family: var(--font-title);
          font-size: 12px;
          color: #1b5e20;
          font-weight: 700;
        }

        .cart-savings-card p {
          font-size: 10px;
          color: #2e7d32;
          margin-top: 1px;
        }

        .savings-badge {
          margin-left: auto;
          background: #2e7d32;
          color: white;
          font-size: 8px;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .bill-card {
          padding: 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-medium);
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bill-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: var(--text-muted);
        }

        .discount-row {
          color: #2e7d32;
          font-weight: 600;
        }

        .free-green {
          color: #2e7d32;
          font-weight: 700;
        }

        .bill-divider {
          height: 1px;
          background: var(--border-medium);
          margin: 4px 0;
        }

        .final-row {
          font-family: var(--font-title);
          font-size: 14px;
          font-weight: 800;
          color: var(--text-dark);
        }

        .express-checkout-section {
          display: flex;
          flex-direction: column;
        }

        .payment-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .payment-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          border-radius: var(--radius-md);
          border: 1.5px solid var(--border-medium);
          background: white;
          cursor: pointer;
          transition: all var(--transition-fast);
          width: 100%;
        }

        .payment-btn:active {
          transform: scale(0.98);
        }

        .payment-btn.selected {
          border-color: var(--primary-color);
          background: rgba(13, 92, 58, 0.02);
        }

        .payment-select-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid var(--text-light);
          position: relative;
        }

        .payment-btn.selected .payment-select-dot {
          border-color: var(--primary-color);
          background: var(--primary-color);
        }

        .payment-btn.selected .payment-select-dot::after {
          content: '';
          position: absolute;
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .gpay-btn {
          background: #111111 !important;
          color: white;
          border: none !important;
          justify-content: flex-start;
        }

        .gpay-btn.selected {
          box-shadow: 0 0 0 3px rgba(13, 92, 58, 0.25);
        }

        .gpay-brand {
          display: flex;
          align-items: center;
          font-family: 'Product Sans', sans-serif;
          font-weight: 500;
          font-size: 14px;
        }

        .pay-txt {
          opacity: 0.85;
          margin-right: 4px;
        }

        .g-logo {
          font-weight: 700;
          color: #4285f4;
          font-size: 16px;
        }

        .pay-logo {
          font-weight: 600;
          color: white;
          margin-left: 2px;
        }

        .cod-btn {
          color: var(--text-dark);
          font-size: 12px;
          font-weight: 600;
        }

        .cart-bottom-cta-bar {
          position: absolute;
          bottom: 64px;
          left: 0;
          right: 0;
          height: 76px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 16px;
          border-top: 1px solid var(--border-light);
          z-index: 100;
          background: var(--bg-glass);
        }

        /* ─── Bottom Navigation Bar ─── */
        .bottom-nav-bar {
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: 64px;
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          gap: 4px;
          transition: all 0.2s ease;
          padding: 6px 12px;
          position: relative;
        }

        .nav-item:hover, .nav-item.active {
          color: var(--primary-color);
        }

        .nav-ai-item {
          position: relative;
          color: var(--primary-color);
        }
        
        .ai-icon {
          animation: pulse 2s infinite alternate;
        }

        .nav-ai-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 32px;
          height: 32px;
          background: rgba(13, 92, 58, 0.1);
          border-radius: 50%;
          filter: blur(6px);
          pointer-events: none;
        }

        .cart-badge-container {
          position: relative;
          display: inline-block;
        }

        .cart-badge-dot {
          position: absolute;
          top: -6px;
          right: -8px;
          background: #ef4444;
          color: white;
          font-size: 8px;
          font-weight: 900;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid white;
        }

        .cta-total-info {
          display: flex;
          flex-direction: column;
        }

        .cta-total-label {
          font-size: 9px;
          color: var(--text-light);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .cta-total-val {
          font-family: var(--font-title);
          font-size: 18px;
          font-weight: 800;
          color: var(--text-dark);
          margin-top: 1px;
        }

        .cart-checkout-btn {
          flex: 1;
          max-width: 200px;
          height: 48px;
        }

        .gpay-themed {
          background: #111111 !important;
          color: white !important;
          border: none !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        /* Success screen styling */
        .checkout-success-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: linear-gradient(180deg, #fdfdfb 0%, #edf4f0 100%);
          padding: 24px;
          height: 100%;
          text-align: center;
        }

        .success-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          max-width: 320px;
        }

        .success-badge {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: var(--primary-color);
          color: white;
          font-family: var(--font-title);
          font-size: 22px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid var(--accent-color);
        }

        .success-icon-wrapper {
          position: relative;
        }

        .success-tick-icon {
          color: var(--primary-color);
        }

        .success-content h2 {
          font-family: var(--font-title);
          font-size: 22px;
          font-weight: 800;
          color: var(--text-dark);
          line-height: 1.2;
        }

        .order-id-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          background: #e1e9e5;
          padding: 4px 8px;
          border-radius: 4px;
          letter-spacing: 0.5px;
        }

        .success-tracking-card {
          width: 100%;
          border-radius: var(--radius-lg);
          padding: 16px;
          border: 1px solid var(--border-medium);
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
        }

        .tracking-row {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .track-icon {
          color: var(--primary-color);
          margin-top: 2px;
        }

        .tracking-row h4 {
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-dark);
          text-transform: uppercase;
        }

        .tracking-row p {
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 1px;
          line-height: 1.3;
        }

        .tracking-row.highlight {
          background: var(--primary-glow);
          padding: 10px;
          border-radius: var(--radius-md);
        }

        .tracking-row.highlight .track-icon {
          color: var(--primary-color);
        }

        .success-thank-you {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .success-btn {
          width: 100%;
          height: 48px;
          margin-top: 8px;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: shimmer 1s infinite linear;
          background: none;
        }
      `}</style>
    </div>
  );
};
