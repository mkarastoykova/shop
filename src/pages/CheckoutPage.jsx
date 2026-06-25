import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './CheckoutPage.css';

const STEPS = ['Delivery', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const { items, subtotal, discountAmount, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [orderNumber] = useState('FD' + Math.random().toString(36).substr(2, 9).toUpperCase());

  const [delivery, setDelivery] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    country: 'Bulgaria',
    notes: '',
  });

  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const deliveryFee = subtotal >= 100 ? 0 : 9.99;
  const finalTotal = total + deliveryFee;

  const handleDeliverySubmit = (e) => {
    e.preventDefault();
    setStep(1);
    window.scrollTo(0, 0);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    clearCart();
    setStep(2);
    window.scrollTo(0, 0);
  };

  if (items.length === 0 && step < 2) {
    return (
      <div className="empty-page">
        <div className="container">
          <div className="empty-state">
            <span className="material-icons">shopping_bag</span>
            <h2>Your cart is empty</h2>
            <Link to="/products/women" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-logo">
          <Link to="/" className="logo"><span className="logo-text">FASHION</span><span className="logo-days">DAYS</span></Link>
        </div>

        {/* Steps */}
        <div className="checkout-steps">
          {STEPS.map((s, i) => (
            <div key={s} className={`checkout-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <span className="step-number">{i < step ? '✓' : i + 1}</span>
              <span className="step-label">{s}</span>
              {i < STEPS.length - 1 && <span className="step-line" />}
            </div>
          ))}
        </div>

        {step === 2 ? (
          <div className="order-success">
            <div className="success-icon"><span className="material-icons">check_circle</span></div>
            <h2>Order Placed Successfully! 🎉</h2>
            <p>Thank you for your purchase. Your order number is:</p>
            <div className="order-number">{orderNumber}</div>
            <p>A confirmation email has been sent to <strong>{delivery.email}</strong></p>
            <p>Estimated delivery: <strong>3-5 business days</strong></p>
            <div className="success-actions">
              <Link to="/" className="btn btn-primary">Continue Shopping</Link>
              <Link to="/account/orders" className="btn btn-outline">View Orders</Link>
            </div>
          </div>
        ) : (
          <div className="checkout-layout">
            <div className="checkout-main">
              {step === 0 && (
                <form onSubmit={handleDeliverySubmit} className="checkout-form">
                  <h2>Delivery Information</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input required value={delivery.firstName} onChange={e => setDelivery({...delivery, firstName: e.target.value})} placeholder="First name" />
                    </div>
                    <div className="form-group">
                      <label>Last Name *</label>
                      <input required value={delivery.lastName} onChange={e => setDelivery({...delivery, lastName: e.target.value})} placeholder="Last name" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input required type="email" value={delivery.email} onChange={e => setDelivery({...delivery, email: e.target.value})} placeholder="email@example.com" />
                    </div>
                    <div className="form-group">
                      <label>Phone *</label>
                      <input required value={delivery.phone} onChange={e => setDelivery({...delivery, phone: e.target.value})} placeholder="+359 xxx xxx xxx" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Street Address *</label>
                    <input required value={delivery.address} onChange={e => setDelivery({...delivery, address: e.target.value})} placeholder="Street and house number" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>City *</label>
                      <input required value={delivery.city} onChange={e => setDelivery({...delivery, city: e.target.value})} placeholder="City" />
                    </div>
                    <div className="form-group">
                      <label>Postal Code *</label>
                      <input required value={delivery.zip} onChange={e => setDelivery({...delivery, zip: e.target.value})} placeholder="ZIP Code" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Country *</label>
                    <select value={delivery.country} onChange={e => setDelivery({...delivery, country: e.target.value})}>
                      <option>Bulgaria</option>
                      <option>Romania</option>
                      <option>Greece</option>
                      <option>Serbia</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Order Notes (optional)</label>
                    <textarea value={delivery.notes} onChange={e => setDelivery({...delivery, notes: e.target.value})} placeholder="Any special instructions?" rows={3} />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">Continue to Payment →</button>
                </form>
              )}

              {step === 1 && (
                <form onSubmit={handlePaymentSubmit} className="checkout-form">
                  <h2>Payment</h2>
                  <div className="payment-methods-select">
                    {[
                      { value: 'card', label: 'Credit / Debit Card', icon: 'credit_card', desc: 'Visa, Mastercard, Amex' },
                      { value: 'googlepay', label: 'Google Pay', icon: 'phone_android', desc: 'Fast & secure checkout' },
                      { value: 'applepay', label: 'Apple Pay', icon: 'phone_iphone', desc: 'Fast & secure checkout' },
                      { value: 'paypal', label: 'PayPal', icon: 'account_balance_wallet', desc: 'Redirect to PayPal' },
                      { value: 'klarna', label: 'Buy Now, Pay Later', icon: 'schedule', desc: 'Pay in 3 interest-free instalments' },
                      { value: 'bank', label: 'Bank Transfer', icon: 'account_balance', desc: '2-3 business days to process' },
                      { value: 'cod', label: 'Cash on Delivery', icon: 'local_shipping', desc: 'Pay when you receive your order' },
                    ].map(m => (
                      <label key={m.value} className={`payment-method-option ${payment.method === m.value ? 'active' : ''}`}>
                        <input type="radio" name="paymentMethod" value={m.value} checked={payment.method === m.value} onChange={() => setPayment({...payment, method: m.value})} />
                        <span className="material-icons">{m.icon}</span>
                        <span className="pm-label-wrap">
                          <span className="pm-label">{m.label}</span>
                          <span className="pm-desc">{m.desc}</span>
                        </span>
                      </label>
                    ))}
                  </div>

                  {payment.method === 'card' && (
                    <div className="card-fields">
                      <div className="form-group">
                        <label>Card Number *</label>
                        <input required value={payment.cardNumber} onChange={e => setPayment({...payment, cardNumber: e.target.value})} placeholder="1234 5678 9012 3456" maxLength={19} />
                      </div>
                      <div className="form-group">
                        <label>Cardholder Name *</label>
                        <input required value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})} placeholder="Name on card" />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Expiry Date *</label>
                          <input required value={payment.expiry} onChange={e => setPayment({...payment, expiry: e.target.value})} placeholder="MM/YY" maxLength={5} />
                        </div>
                        <div className="form-group">
                          <label>CVV *</label>
                          <input required value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value})} placeholder="123" maxLength={4} type="password" />
                        </div>
                      </div>
                    </div>
                  )}

                  {payment.method === 'googlepay' && (
                    <div className="wallet-pay-note">
                      <span className="material-icons">check_circle</span>
                      <p>You'll confirm the payment with Google Pay on the next screen. Quick and secure.</p>
                    </div>
                  )}

                  {payment.method === 'applepay' && (
                    <div className="wallet-pay-note">
                      <span className="material-icons">check_circle</span>
                      <p>You'll confirm the payment with Face ID or Touch ID via Apple Pay.</p>
                    </div>
                  )}

                  {payment.method === 'paypal' && (
                    <div className="paypal-note">
                      <span className="material-icons">account_balance_wallet</span>
                      <p>You will be redirected to PayPal to complete your payment securely.</p>
                    </div>
                  )}

                  {payment.method === 'klarna' && (
                    <div className="klarna-note">
                      <span className="material-icons">schedule</span>
                      <div>
                        <p><strong>Buy Now, Pay Later with Klarna</strong></p>
                        <p>Split your purchase into 3 interest-free payments. First payment today, then every 30 days.</p>
                        <ul>
                          <li>No interest, no fees (if paid on time)</li>
                          <li>Instant approval decision</li>
                          <li>Available for orders over €20</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {payment.method === 'bank' && (
                    <div className="bank-note">
                      <span className="material-icons">account_balance</span>
                      <div>
                        <p><strong>Bank Transfer Details</strong></p>
                        <p>Transfer to: <strong>FashionDays EOOD</strong></p>
                        <p>IBAN: <strong>BG80 BNBG 9661 1020 3456 78</strong></p>
                        <p>BIC/SWIFT: <strong>BNBGBGSD</strong></p>
                        <p className="bank-note-warning">⚠ Your order will be processed within 2–3 business days after payment is received.</p>
                      </div>
                    </div>
                  )}

                  {payment.method === 'cod' && (
                    <div className="cod-note">
                      <span className="material-icons">local_shipping</span>
                      <p>Pay in cash when your order is delivered. A small handling fee of €2 applies.</p>
                    </div>
                  )}

                  <div className="checkout-nav">
                    <button type="button" className="btn btn-outline" onClick={() => setStep(0)}>← Back</button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Processing...' : `Place Order · €${finalTotal.toFixed(2)}`}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="checkout-summary">
              <h3>Order Summary</h3>
              <div className="checkout-items">
                {items.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="checkout-item">
                    <div className="checkout-item-img">
                      <img src={item.image} alt={item.name} />
                      <span className="checkout-item-qty">{item.quantity}</span>
                    </div>
                    <div className="checkout-item-details">
                      <p className="checkout-item-name">{item.name}</p>
                      <p className="checkout-item-meta">{item.selectedSize} · {item.selectedColor}</p>
                    </div>
                    <span className="checkout-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-row"><span>Subtotal</span><span>€{subtotal.toFixed(2)}</span></div>
              {discountAmount > 0 && <div className="summary-row discount"><span>Discount</span><span>-€{discountAmount.toFixed(2)}</span></div>}
              <div className="summary-row"><span>Delivery</span><span>{deliveryFee === 0 ? 'FREE' : `€${deliveryFee.toFixed(2)}`}</span></div>
              <div className="summary-total"><span>Total</span><span>€{finalTotal.toFixed(2)}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
