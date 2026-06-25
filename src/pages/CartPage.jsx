import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

export default function CartPage() {
  const { items, itemCount, subtotal, discountAmount, total, removeFromCart, updateQuantity, coupon, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const navigate = useNavigate();

  const handleCoupon = () => {
    setCouponError(''); setCouponSuccess('');
    if (applyCoupon(couponInput)) { setCouponSuccess(`Coupon ${couponInput.toUpperCase()} applied!`); setCouponInput(''); }
    else setCouponError('Invalid coupon code');
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart-page">
        <div className="container">
          <div className="empty-cart">
            <span className="material-icons">shopping_bag</span>
            <h2>Your cart is empty</h2>
            <p>Add items to your cart to continue shopping</p>
            <Link to="/products/women" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart <span className="item-count">({itemCount} items)</span></h1>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <p className="cart-item-brand">{item.brand}</p>
                  <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <div className="cart-item-meta">
                    {item.selectedSize && <span className="meta-tag">Size: {item.selectedSize}</span>}
                    {item.selectedColor && <span className="meta-tag">Color: {item.selectedColor}</span>}
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-selector">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}>−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}>
                      <span className="material-icons">delete_outline</span> Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-price">
                  {item.originalPrice && <span className="original-price">€{item.originalPrice.toFixed(2)}</span>}
                  <span className={`cart-price ${item.discount ? 'sale-price' : ''}`}>€{(item.price * item.quantity).toFixed(2)}</span>
                  {item.discount > 0 && <span className="item-discount-tag">-{item.discount}%</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="summary-row discount">
                <span>Coupon <strong>{coupon}</strong></span>
                <span>-€{discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Delivery</span>
              <span className="free-delivery">{subtotal >= 100 ? 'FREE' : '€9.99'}</span>
            </div>

            {subtotal < 100 && (
              <p className="free-delivery-note">
                Add €{(100 - subtotal).toFixed(2)} more for free delivery!
              </p>
            )}

            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span>€{(total + (subtotal < 100 ? 9.99 : 0)).toFixed(2)}</span>
            </div>

            {/* Coupon */}
            <div className="coupon-section">
              {coupon ? (
                <div className="applied-coupon">
                  <span className="material-icons">check_circle</span>
                  <span>Code <strong>{coupon}</strong> applied</span>
                  <button onClick={removeCoupon} className="remove-coupon">×</button>
                </div>
              ) : (
                <>
                  <div className="coupon-input-row">
                    <input value={couponInput} onChange={e => setCouponInput(e.target.value)} placeholder="Coupon code (e.g. SLAY)" onKeyDown={e => e.key === 'Enter' && handleCoupon()} />
                    <button className="btn btn-outline" onClick={handleCoupon}>Apply</button>
                  </div>
                  {couponError && <p className="coupon-error">{couponError}</p>}
                  {couponSuccess && <p className="coupon-success">{couponSuccess}</p>}
                  <p className="coupon-hint">Try: SLAY, GENIUS, SPRING10, FASHION15</p>
                </>
              )}
            </div>

            <button className="btn btn-primary btn-checkout" onClick={() => navigate('/checkout')}>
              <span className="material-icons">lock</span> Proceed to Checkout
            </button>

            <div className="payment-assurance">
              <div className="assurance-item"><span className="material-icons">verified_user</span> Secure checkout</div>
              <div className="assurance-item"><span className="material-icons">refresh</span> Easy returns</div>
            </div>

            <div className="cart-payment-icons">
              <span className="payment-badge">VISA</span>
              <span className="payment-badge">Mastercard</span>
              <span className="payment-badge">PayPal</span>
            </div>
          </div>
        </div>

        <div className="continue-shopping">
          <Link to="/products/women" className="btn btn-outline">← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
