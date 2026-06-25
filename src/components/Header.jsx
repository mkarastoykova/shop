import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Header.css';

const navLinks = [
  { label: 'Women', path: '/products/women', sub: ['Dresses','Tops & T-Shirts','Jeans','Jackets & Coats','Shoes','Bags','Accessories','Beauty'] },
  { label: 'Men', path: '/products/men', sub: ['T-Shirts & Polos','Shirts','Jeans','Jackets & Coats','Shoes','Bags','Accessories'] },
  { label: 'Kids', path: '/products/kids', sub: ['Girls','Boys','Baby','Shoes'] },
  { label: 'Sport', path: '/products/sport', sub: ['Women Sport','Men Sport','Footwear','Equipment'] },
  { label: 'Beauty', path: '/products/beauty', sub: ['Skincare','Makeup','Fragrance','Hair'] },
  { label: 'Sale', path: '/products/sale', sub: [], isSale: true },
  { label: 'Brands', path: '/brands', sub: ['Nike','UGG','Guess','Boss','Calvin Klein','Karl Lagerfeld','Liu Jo','Fossil'] },
];

export default function Header() {
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/search?q=${encodeURIComponent(search)}`); setShowSearch(false); setSearch(''); }
  };

  return (
    <>
      <header className="header">
        <div className="header-top">
          <span>🚚 Free delivery on orders over €100</span>
          <span>|</span>
          <span>30-day returns</span>
          <span>|</span>
          <span>Secure payment</span>
        </div>
        <div className="header-main">
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            <span className="material-icons">{mobileOpen ? 'close' : 'menu'}</span>
          </button>

          <Link to="/" className="logo">
            <span className="logo-text">FASHION</span>
            <span className="logo-days">DAYS</span>
          </Link>

          <nav className={`main-nav ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map(link => (
              <div key={link.label} className="nav-item" onMouseEnter={() => setActiveMenu(link.label)} onMouseLeave={() => setActiveMenu(null)}>
                <Link to={link.path} className={`nav-link ${link.isSale ? 'sale-link' : ''}`} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
                {link.sub.length > 0 && activeMenu === link.label && (
                  <div className="mega-menu">
                    <div className="mega-menu-inner">
                      <div className="mega-menu-col">
                        <h4>All {link.label}</h4>
                        {link.sub.map(sub => (
                          <Link key={sub} to={`${link.path}?sub=${encodeURIComponent(sub)}`} className="mega-link" onClick={() => setActiveMenu(null)}>
                            {sub}
                          </Link>
                        ))}
                      </div>
                      <div className="mega-menu-promo">
                        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=400&fit=crop" alt={link.label} />
                        <div className="mega-promo-text">
                          <p>NEW COLLECTION</p>
                          <Link to={link.path} className="btn btn-dark" onClick={() => setActiveMenu(null)}>Shop Now</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-btn" onClick={() => setShowSearch(!showSearch)} title="Search">
              <span className="material-icons">search</span>
            </button>
            <Link to="/wishlist" className="icon-btn" title="Wishlist">
              <span className="material-icons">favorite_border</span>
              {wishlistItems.length > 0 && <span className="badge">{wishlistItems.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn" title="Cart">
              <span className="material-icons">shopping_bag</span>
              {itemCount > 0 && <span className="badge">{itemCount}</span>}
            </Link>
            {user ? (
              <div className="user-menu-wrapper" onMouseEnter={() => setShowUserMenu(true)} onMouseLeave={() => setShowUserMenu(false)}>
                <button className="icon-btn user-btn">
                  <img src={user.avatar} alt={user.name} className="user-avatar" />
                </button>
                {showUserMenu && (
                  <div className="user-dropdown">
                    <p className="user-name">Hi, {user.name}!</p>
                    <Link to="/account" onClick={() => setShowUserMenu(false)}>My Account</Link>
                    <Link to="/account/orders" onClick={() => setShowUserMenu(false)}>Orders</Link>
                    <Link to="/wishlist" onClick={() => setShowUserMenu(false)}>Wishlist</Link>
                    <button onClick={() => { logout(); setShowUserMenu(false); }}>Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <button className="icon-btn" onClick={() => setShowAuthModal(true)} title="Account">
                <span className="material-icons">person_outline</span>
              </button>
            )}
          </div>
        </div>

        {showSearch && (
          <div className="search-overlay">
            <form onSubmit={handleSearch} className="search-form">
              <span className="material-icons">search</span>
              <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products, brands..." />
              <button type="submit" className="btn btn-dark">Search</button>
              <button type="button" className="icon-btn" onClick={() => setShowSearch(false)}>
                <span className="material-icons">close</span>
              </button>
            </form>
          </div>
        )}
      </header>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
}
