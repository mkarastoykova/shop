import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brands as brandList, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './BrandsPage.css';

const brandImages = {
  'Nike': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
  'UGG': 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=300&h=200&fit=crop',
  'Guess': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=200&fit=crop',
  'Boss': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=200&fit=crop',
  'Calvin Klein': 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=200&fit=crop',
  'Karl Lagerfeld': 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=200&fit=crop',
  'LC Waikiki': 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=200&fit=crop',
  'Liu Jo': 'https://images.unsplash.com/photo-1584917865442-de89be371087?w=300&h=200&fit=crop',
  'Puma': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
  'Fossil': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop',
  'Tommy Hilfiger': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
  'Mango': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=200&fit=crop',
  'Zara': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=200&fit=crop',
  'H&M': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=200&fit=crop',
  'Adidas': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
  'Michael Kors': 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=200&fit=crop',
  'Versace': 'https://images.unsplash.com/photo-1561861422-a549073e547a?w=300&h=200&fit=crop',
  'OXXO': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=200&fit=crop',
};

export default function BrandsPage() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const filteredBrands = brandList.filter(b => b.toLowerCase().includes(search.toLowerCase()));
  const brandProducts = selected ? products.filter(p => p.brand === selected).slice(0, 8) : [];

  return (
    <div className="brands-page">
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #2c2c54, #40407a)' }}>
        <div className="container">
          <h1>Discover Your Favorite Brands</h1>
          <p>Premium fashion from the world's top brands</p>
        </div>
      </div>

      <div className="container">
        <div className="brands-search">
          <span className="material-icons">search</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search brands..." />
        </div>

        <div className="brands-grid">
          {filteredBrands.map(brand => (
            <button key={brand} className={`brand-tile ${selected === brand ? 'active' : ''}`} onClick={() => setSelected(selected === brand ? null : brand)}>
              <div className="brand-tile-image">
                <img src={brandImages[brand] || brandImages['Zara']} alt={brand} loading="lazy" />
                <div className="brand-tile-overlay">
                  <span>{brand}</span>
                  <small>{products.filter(p => p.brand === brand).length} products</small>
                </div>
              </div>
            </button>
          ))}
        </div>

        {selected && (
          <div className="brand-products-section">
            <div className="section-header">
              <h2>{selected}</h2>
              <Link to={`/brand/${selected.toLowerCase().replace(/\s+/g, '-')}`} className="see-all-link">See all →</Link>
            </div>
            <div className="product-grid">
              {brandProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
