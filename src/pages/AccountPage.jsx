import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import AuthModal from '../components/AuthModal';
import './AccountPage.css';

const mockOrders = [
  { id: 'FD001XY2Z', date: '2026-02-10', status: 'Delivered', total: 189.97, items: 3 },
  { id: 'FD002AB3C', date: '2026-01-28', status: 'Delivered', total: 75.49, items: 2 },
  { id: 'FD003CD4E', date: '2026-01-05', status: 'Delivered', total: 249.99, items: 1 },
];

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { items: wishlist } = useWishlist();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  if (!user) {
    return (
      <div className="empty-page">
        <div className="container">
          <div className="empty-state">
            <span className="material-icons">person_outline</span>
            <h2>Sign in to your account</h2>
            <p>View your orders, wishlist, and manage your profile</p>
            <button className="btn btn-primary" onClick={() => setShowAuthModal(true)}>Sign In</button>
            {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="account-page">
      <div className="container">
        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-user-info">
              <img src={user.avatar} alt={user.name} className="account-avatar" />
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <nav className="account-nav">
              {[
                { id: 'profile', icon: 'person', label: 'My Profile' },
                { id: 'orders', icon: 'receipt_long', label: 'Orders' },
                { id: 'wishlist', icon: 'favorite_border', label: `Wishlist (${wishlist.length})` },
                { id: 'addresses', icon: 'location_on', label: 'Addresses' },
                { id: 'settings', icon: 'settings', label: 'Settings' },
              ].map(item => (
                <button key={item.id} className={`account-nav-item ${activeSection === item.id ? 'active' : ''}`} onClick={() => setActiveSection(item.id)}>
                  <span className="material-icons">{item.icon}</span>
                  {item.label}
                </button>
              ))}
              <button className="account-nav-item logout" onClick={() => { logout(); navigate('/'); }}>
                <span className="material-icons">logout</span> Sign Out
              </button>
            </nav>
          </aside>

          <main className="account-main">
            {activeSection === 'profile' && (
              <div className="account-section">
                <h2>My Profile</h2>
                <form className="profile-form" onSubmit={e => { e.preventDefault(); alert('Profile updated!'); }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name</label>
                      <input defaultValue={user.name.split(' ')[0]} placeholder="First name" />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input defaultValue={user.name.split(' ')[1] || ''} placeholder="Last name" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue={user.email} />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input placeholder="+359 xxx xxx xxx" />
                  </div>
                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>Gender</label>
                    <select>
                      <option>Female</option>
                      <option>Male</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </form>
              </div>
            )}

            {activeSection === 'orders' && (
              <div className="account-section">
                <h2>My Orders</h2>
                {mockOrders.length === 0 ? (
                  <div className="empty-state small">
                    <p>You haven&apos;t placed any orders yet.</p>
                    <Link to="/products/women" className="btn btn-primary">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="orders-list">
                    {mockOrders.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div>
                            <p className="order-id">Order #{order.id}</p>
                            <p className="order-date">{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          </div>
                          <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                        </div>
                        <div className="order-details">
                          <span>{order.items} item(s)</span>
                          <span className="order-total">€{order.total.toFixed(2)}</span>
                        </div>
                        <div className="order-actions">
                          <button className="btn btn-outline btn-sm">View Details</button>
                          <button className="btn btn-outline btn-sm">Track Order</button>
                          <button className="btn btn-outline btn-sm">Return</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSection === 'wishlist' && (
              <div className="account-section">
                <h2>My Wishlist ({wishlist.length})</h2>
                {wishlist.length === 0 ? (
                  <div className="empty-state small">
                    <p>Your wishlist is empty.</p>
                    <Link to="/products/women" className="btn btn-primary">Discover Products</Link>
                  </div>
                ) : (
                  <Link to="/wishlist" className="btn btn-primary">View Wishlist</Link>
                )}
              </div>
            )}

            {activeSection === 'addresses' && (
              <div className="account-section">
                <h2>Saved Addresses</h2>
                <div className="addresses-grid">
                  <div className="address-card">
                    <div className="address-badge">Default</div>
                    <p><strong>Home</strong></p>
                    <p>123 Fashion Street</p>
                    <p>Sofia 1000, Bulgaria</p>
                    <div className="address-actions">
                      <button className="btn btn-outline btn-sm">Edit</button>
                      <button className="btn btn-outline btn-sm">Delete</button>
                    </div>
                  </div>
                  <button className="add-address-btn">
                    <span className="material-icons">add</span>
                    <span>Add New Address</span>
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'settings' && (
              <div className="account-section">
                <h2>Account Settings</h2>
                <div className="settings-group">
                  <h3>Notifications</h3>
                  {['Email newsletters', 'Order updates', 'Promotions & discounts', 'New arrivals'].map(pref => (
                    <label key={pref} className="toggle-label">
                      <span>{pref}</span>
                      <input type="checkbox" defaultChecked className="toggle-input" />
                    </label>
                  ))}
                </div>
                <div className="settings-group">
                  <h3>Change Password</h3>
                  <div className="form-group"><label>Current Password</label><input type="password" placeholder="••••••••" /></div>
                  <div className="form-group"><label>New Password</label><input type="password" placeholder="••••••••" /></div>
                  <div className="form-group"><label>Confirm Password</label><input type="password" placeholder="••••••••" /></div>
                  <button className="btn btn-primary">Update Password</button>
                </div>
                <div className="settings-group danger-zone">
                  <h3>Danger Zone</h3>
                  <button className="btn btn-danger" onClick={() => { if (window.confirm('Are you sure you want to delete your account?')) logout(); }}>Delete Account</button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
