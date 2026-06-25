import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './WishlistPage.css';

export default function WishlistPage() {
  const { items, remove } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="empty-page">
        <div className="container">
          <div className="empty-state">
            <span className="material-icons">favorite_border</span>
            <h2>Your wishlist is empty</h2>
            <p>Save your favorite items and come back to them anytime</p>
            <Link to="/products/women" className="btn btn-primary">Discover Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="page-header">
          <h1>My Wishlist <span className="count-badge">({items.length})</span></h1>
          <p>Your saved items are waiting for you</p>
        </div>
        <div className="product-grid">
          {items.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
