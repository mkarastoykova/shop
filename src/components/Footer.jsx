import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const footerLinks = {
  'Information & Terms': [
    { label: 'FAQ', path: '/faq' },
    { label: 'Return Policy', path: '/returns' },
    { label: 'Cookie Policy', path: '/cookies' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy' },
  ],
  'Orders & Delivery': [
    { label: 'Track Order', path: '/track-order' },
    { label: 'Payment Methods', path: '/payment' },
    { label: 'Delivery Methods', path: '/delivery' },
    { label: 'Warranty', path: '/warranty' },
    { label: 'Return Information', path: '/returns' },
  ],
  'Customer Service': [
    { label: 'Help Center', path: '/help' },
    { label: 'Size Guide', path: '/size-guide' },
    { label: 'Gift Cards', path: '/gift-cards' },
    { label: 'Loyalty Program', path: '/loyalty' },
    { label: 'Corporate Sales', path: '/corporate' },
  ],
};

const socials = [
  { name: 'Facebook', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1200px-Facebook_Logo_%282019%29.png', url: 'https://facebook.com' },
  { name: 'Instagram', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/1200px-Instagram_icon.png', url: 'https://instagram.com' },
  { name: 'Pinterest', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Pinterest_favicon_circle_red.svg/1200px-Pinterest_favicon_circle_red.svg.png', url: 'https://pinterest.com' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <div className="container">
          <h3>Follow your style to the next great find!</h3>
          <p>Subscribe for exclusive offers, new collections & fashion inspiration</p>
          {subscribed ? (
            <div className="subscribe-success">
              <span className="material-icons">check_circle</span>
              <p>Thank you for subscribing! Check your inbox for exclusive deals.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-options">
                <label><input type="radio" name="gender" defaultChecked /> Women&apos;s offers</label>
                <label><input type="radio" name="gender" /> Men&apos;s offers</label>
              </div>
              <div className="newsletter-input-row">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" required />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </div>
              <p className="newsletter-disclaimer">I confirm I am 16+ years old. <Link to="/privacy">Privacy Policy</Link></p>
            </form>
          )}
        </div>
      </div>

      <div className="footer-links">
        <div className="container">
          <div className="footer-grid">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section} className="footer-col">
                <h4 className="footer-heading" onClick={() => setActiveAccordion(activeAccordion === section ? null : section)}>
                  {section}
                  <span className="material-icons accordion-icon">{activeAccordion === section ? 'expand_less' : 'expand_more'}</span>
                </h4>
                <ul className={`footer-link-list ${activeAccordion === section ? 'open' : ''}`}>
                  {links.map(link => (
                    <li key={link.label}><Link to={link.path}>{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer-col">
              <h4 className="footer-heading">Social Media</h4>
              <div className="social-links">
                {socials.map(s => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-link">
                    <img src={s.icon} alt={s.name} />
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
              <div className="payment-icons">
                <h4>Payment Methods</h4>
                <div className="payment-methods">
                  <span className="payment-badge">VISA</span>
                  <span className="payment-badge">Mastercard</span>
                  <span className="payment-badge">PayPal</span>
                  <span className="payment-badge">Apple Pay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>© 2001 - 2026 Fashion Days International SA</p>
            <div className="footer-bottom-links">
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
