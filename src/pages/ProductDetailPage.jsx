import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="not-found-page">
        <h2>Product not found</h2>
        <p>The product you&apos;re looking for doesn&apos;t exist.</p>
        <button className="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  // Generate multiple images from the same base
  const productImages = [
    product.image,
    product.image.replace('w=400', 'w=401'),
    product.image.replace('w=400', 'w=402'),
  ];

  const relatedProducts = products.filter(p => p.id !== product.id && (p.brand === product.brand || p.subcategory === product.subcategory)).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (product.sizes.length > 1 && !selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addToCart(product, selectedSize || product.sizes[0], selectedColor);
    for (let i = 0; i < quantity - 1; i++) addToCart(product, selectedSize || product.sizes[0], selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb detail-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to={`/products/${product.category}`}>{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</Link>
          <span>›</span>
          <Link to={`/products/${product.category}?sub=${encodeURIComponent(product.subcategory)}`}>{product.subcategory}</Link>
          <span>›</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-layout">
          {/* Images */}
          <div className="product-images">
            <div className="thumbnail-strip">
              {productImages.map((img, i) => (
                <button key={i} className={`thumbnail ${i === activeImage ? 'active' : ''}`} onClick={() => setActiveImage(i)}>
                  <img src={img} alt={`${product.name} ${i + 1}`} />
                </button>
              ))}
            </div>
            <div className="main-image">
              <img src={productImages[activeImage]} alt={product.name} />
              {product.discount > 0 && <span className="detail-discount-badge">-{product.discount}%</span>}
              {product.isNew && <span className="detail-new-badge">NEW</span>}
            </div>
          </div>

          {/* Info */}
          <div className="product-info-panel">
            <p className="detail-brand">
              <Link to={`/brand/${product.brand.toLowerCase().replace(/\s+/g, '-')}`}>{product.brand}</Link>
            </p>
            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <div className="stars">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={`star ${s <= Math.round(product.rating) ? 'filled' : ''}`}>★</span>
                ))}
              </div>
              <span className="rating-value">{product.rating}</span>
              <span className="review-count">({product.reviews} reviews)</span>
            </div>

            <div className="detail-price">
              {product.originalPrice && (
                <span className="original-price">€{product.originalPrice.toFixed(2)}</span>
              )}
              <span className={`current-price ${product.discount ? 'sale-price' : ''}`}>
                €{product.price.toFixed(2)}
              </span>
              {product.discount > 0 && (
                <span className="saving-badge">Save €{(product.originalPrice - product.price).toFixed(2)}</span>
              )}
            </div>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="option-group">
                <label className="option-label">Color: <strong>{selectedColor}</strong></label>
                <div className="color-options">
                  {product.colors.map(c => (
                    <button key={c} className={`color-option ${selectedColor === c ? 'active' : ''}`} onClick={() => setSelectedColor(c)} title={c}
                      style={{ background: colorMap[c] || '#ddd' }}>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div className="option-group">
              <div className="option-label-row">
                <label className="option-label">Size: {selectedSize && <strong>{selectedSize}</strong>}</label>
                <Link to="/size-guide" className="size-guide-link">Size Guide</Link>
              </div>
              {sizeError && <p className="size-error">Please select a size</p>}
              <div className="size-options">
                {product.sizes.map(s => (
                  <button key={s} className={`size-btn ${selectedSize === s ? 'active' : ''}`} onClick={() => { setSelectedSize(s); setSizeError(false); }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="option-group">
              <label className="option-label">Quantity:</label>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="qty-btn">−</button>
                <span className="qty-value">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="qty-btn">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="detail-actions">
              <button className={`btn btn-primary btn-add-cart ${added ? 'added' : ''}`} onClick={handleAddToCart}>
                {added ? (
                  <><span className="material-icons">check</span> Added to Cart!</>
                ) : (
                  <><span className="material-icons">shopping_bag</span> Add to Cart</>
                )}
              </button>
              <button className={`btn btn-wishlist ${wishlisted ? 'active' : ''}`} onClick={() => toggle(product)}>
                <span className="material-icons">{wishlisted ? 'favorite' : 'favorite_border'}</span>
              </button>
            </div>

            {/* Perks */}
            <div className="detail-perks">
              <div className="perk"><span className="material-icons">local_shipping</span> Free delivery on orders over €100</div>
              <div className="perk"><span className="material-icons">refresh</span> 30-day free returns</div>
              <div className="perk"><span className="material-icons">verified_user</span> Authentic products guaranteed</div>
            </div>

            {/* Tabs */}
            <div className="detail-tabs">
              {['description', 'details', 'reviews'].map(tab => (
                <button key={tab} className={`detail-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            <div className="tab-content">
              {activeTab === 'description' && (
                <div>
                  <p>Premium quality {product.name.toLowerCase()} from {product.brand}. This stylish piece is crafted with attention to detail, offering the perfect blend of comfort and fashion. An essential addition to any wardrobe.</p>
                  <p>Perfect for everyday wear or special occasions. The versatile design allows you to dress it up or down, making it a must-have piece this season.</p>
                </div>
              )}
              {activeTab === 'details' && (
                <ul className="detail-list">
                  <li><strong>Brand:</strong> {product.brand}</li>
                  <li><strong>Category:</strong> {product.subcategory}</li>
                  <li><strong>Available sizes:</strong> {product.sizes.join(', ')}</li>
                  <li><strong>Available colors:</strong> {product.colors.length > 0 ? product.colors.join(', ') : 'One color'}</li>
                  <li><strong>Material:</strong> 95% Cotton, 5% Elastane</li>
                  <li><strong>Care:</strong> Machine wash at 30°C</li>
                  <li><strong>Item No.:</strong> FD-{product.id.toString().padStart(6, '0')}</li>
                </ul>
              )}
              {activeTab === 'reviews' && (
                <div className="reviews-section">
                  <div className="rating-summary">
                    <div className="big-rating">{product.rating}</div>
                    <div>
                      <div className="stars large">
                        {[1,2,3,4,5].map(s => <span key={s} className={`star ${s <= Math.round(product.rating) ? 'filled' : ''}`}>★</span>)}
                      </div>
                      <p>{product.reviews} reviews</p>
                    </div>
                  </div>
                  <div className="review-list">
                    {[
                      { author: 'Sarah M.', rating: 5, text: 'Absolutely love this! Great quality and fits perfectly.', date: '2 days ago' },
                      { author: 'Emma K.', rating: 4, text: 'Beautiful product, exactly as described. Fast shipping!', date: '1 week ago' },
                      { author: 'Anna P.', rating: 5, text: 'Highly recommend. Very comfortable and stylish.', date: '2 weeks ago' },
                    ].map((r, i) => (
                      <div key={i} className="review-item">
                        <div className="review-header">
                          <strong>{r.author}</strong>
                          <div className="stars small">{[1,2,3,4,5].map(s => <span key={s} className={`star ${s <= r.rating ? 'filled' : ''}`}>★</span>)}</div>
                          <span className="review-date">{r.date}</span>
                        </div>
                        <p>{r.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2>You May Also Like</h2>
            <div className="product-grid">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

const colorMap = {
  'Black': '#1a1a1a', 'White': '#f5f5f5', 'Navy': '#1a237e', 'Beige': '#f5f0e8',
  'Red': '#c62828', 'Pink': '#f06292', 'Blue': '#1565c0', 'Green': '#2e7d32',
  'Brown': '#6d4c41', 'Gray': '#757575', 'Gold': '#ffd700', 'Silver': '#c0c0c0',
  'Camel': '#c19a6b', 'Dark Blue': '#0d47a1', 'Light Blue': '#4fc3f7',
};
