import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [hovered, setHovered] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizes, setShowSizes] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.sizes.length > 1 && !selectedSize) {
      setShowSizes(true);
      return;
    }
    addToCart(product, selectedSize || product.sizes[0], product.colors[0] || '');
    setAddedToCart(true);
    setShowSizes(false);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
  };

  const handleSizeSelect = (e, size) => {
    e.preventDefault();
    setSelectedSize(size);
    addToCart(product, size, product.colors[0] || '');
    setAddedToCart(true);
    setShowSizes(false);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="product-card" onMouseEnter={() => setHovered(true)} onMouseLeave={() => { setHovered(false); setShowSizes(false); }}>
      <Link to={`/product/${product.id}`} className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}
        {product.isNew && !product.discount && <span className="new-badge">NEW</span>}

        <button className={`wishlist-btn ${wishlisted ? 'active' : ''}`} onClick={handleWishlist} title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}>
          <span className="material-icons">{wishlisted ? 'favorite' : 'favorite_border'}</span>
        </button>

        {hovered && !showSizes && (
          <button className={`quick-add-btn ${addedToCart ? 'added' : ''}`} onClick={handleAddToCart}>
            {addedToCart ? (
              <><span className="material-icons">check</span> Added!</>
            ) : (
              <><span className="material-icons">shopping_bag</span> Quick Add</>
            )}
          </button>
        )}

        {showSizes && (
          <div className="size-picker-overlay" onClick={e => e.preventDefault()}>
            <p>Select size:</p>
            <div className="size-options">
              {product.sizes.map(size => (
                <button key={size} className="size-chip" onClick={e => handleSizeSelect(e, size)}>{size}</button>
              ))}
            </div>
          </div>
        )}
      </Link>

      <div className="product-info">
        <p className="product-brand">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-rating">
          <div className="stars">
            {[1,2,3,4,5].map(s => (
              <span key={s} className={`star ${s <= Math.round(product.rating) ? 'filled' : ''}`}>★</span>
            ))}
          </div>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="product-price">
          {product.originalPrice && <span className="original-price">€{product.originalPrice.toFixed(2)}</span>}
          <span className={`current-price ${product.discount ? 'sale-price' : ''}`}>€{product.price.toFixed(2)}</span>
        </div>
        {product.colors.length > 0 && (
          <div className="color-dots">
            {product.colors.slice(0, 4).map(c => (
              <span key={c} className="color-dot" title={c} style={{ background: colorMap[c] || '#ccc' }} />
            ))}
            {product.colors.length > 4 && <span className="color-more">+{product.colors.length - 4}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

const colorMap = {
  'Black': '#1a1a1a', 'White': '#f5f5f5', 'Navy': '#1a237e', 'Beige': '#f5f0e8',
  'Red': '#c62828', 'Pink': '#f06292', 'Blue': '#1565c0', 'Green': '#2e7d32',
  'Brown': '#6d4c41', 'Gray': '#757575', 'Gold': '#ffd700', 'Silver': '#c0c0c0',
  'Camel': '#c19a6b', 'Floral': '#e91e63', 'Geometric': '#9c27b0', 'Dark Blue': '#0d47a1',
  'Light Blue': '#4fc3f7', 'Rose Gold': '#b76e79', 'Natural': '#f5e6d3', 'Cream': '#fffdd0',
};
