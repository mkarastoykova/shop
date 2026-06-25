import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import BrandShowcase from '../components/BrandShowcase';
import InspirationSection from '../components/InspirationSection';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './HomePage.css';

const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8);
const saleProducts = products.filter(p => p.discount > 0).slice(0, 8);
const newArrivals = products.filter(p => p.isNew).slice(0, 8);

const shopCategories = [
  { label: "Women's Fashion", image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop', link: '/products/women', color: '#fce4ec' },
  { label: "Men's Fashion", image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop', link: '/products/men', color: '#e3f2fd' },
  { label: "Kids", image: 'https://images.unsplash.com/photo-1543854680-f11fb1a0b4e4?w=400&h=500&fit=crop', link: '/products/kids', color: '#f3e5f5' },
  { label: "Sport", image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop', link: '/products/sport', color: '#e8f5e9' },
  { label: "Beauty", image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop', link: '/products/beauty', color: '#fff3e0' },
  { label: "Sale", image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=500&fit=crop', link: '/products/sale', color: '#ffebee' },
];

const perks = [
  { icon: 'local_shipping', title: 'Free Delivery', desc: 'On orders over €100' },
  { icon: 'refresh', title: '30-Day Returns', desc: 'Hassle-free returns' },
  { icon: 'lock', title: 'Secure Payment', desc: 'SSL encrypted checkout' },
  { icon: 'headset_mic', title: '24/7 Support', desc: 'Always here to help' },
];

function ProductRow({ title, products, link }) {
  return (
    <section className="product-row-section">
      <div className="container">
        <div className="section-header">
          <h2>{title}</h2>
          <Link to={link} className="see-all-link">See all →</Link>
        </div>
        <div className="product-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroBanner />

      {/* Category Quick Links */}
      <section className="category-section">
        <div className="container">
          <h2 className="category-title">Shop by Category</h2>
          <div className="category-grid">
            {shopCategories.map(cat => (
              <Link key={cat.label} to={cat.link} className="category-card" style={{ '--cat-color': cat.color }}>
                <div className="category-image-wrapper">
                  <img src={cat.image} alt={cat.label} loading="lazy" />
                </div>
                <span className="category-label">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Perks Bar */}
      <div className="perks-bar">
        <div className="container">
          {perks.map(perk => (
            <div key={perk.title} className="perk-item">
              <span className="material-icons">{perk.icon}</span>
              <div>
                <strong>{perk.title}</strong>
                <p>{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sale Banner */}
      <section className="sale-banner">
        <div className="container">
          <div className="sale-banner-inner">
            <div className="sale-banner-text">
              <span className="sale-eyebrow">Limited Time</span>
              <h2>SALE UP TO -50%</h2>
              <p>Hundreds of brands at amazing prices. Don&apos;t miss out!</p>
              <Link to="/products/sale" className="btn btn-white">Shop Sale Now</Link>
            </div>
            <div className="sale-banner-image">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop" alt="Sale" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <ProductRow title="Most Wanted" products={featuredProducts} link="/products/women" />

      <BrandShowcase />

      {/* Sale Products */}
      <ProductRow title="🔥 On Sale Now" products={saleProducts} link="/products/sale" />

      <InspirationSection />

      {/* New Arrivals */}
      <ProductRow title="✨ New Arrivals" products={newArrivals} link="/products/women?sort=newest" />

      {/* Daily Offers Banner  */}
      <section className="daily-offers">
        <div className="container">
          <div className="section-header">
            <h2>Daily Offers</h2>
            <p>Use code at checkout for extra discounts</p>
          </div>
          <div className="offers-grid">
            {[
              { code: 'SLAY', discount: '25%', color: '#ff6b6b', category: 'Beauty & Accessories', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop' },
              { code: 'GENIUS', discount: '20%', color: '#4ecdc4', category: 'All Fashion', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=300&fit=crop' },
              { code: 'SPRING10', discount: '10%', color: '#a29bfe', category: 'Spring Collection', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop' },
              { code: 'FASHION15', discount: '15%', color: '#fd79a8', category: 'Trending Picks', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop' },
              { code: 'SUMMER30', discount: '30%', color: '#fdcb6e', category: 'Summer Styles', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=300&fit=crop' },
              { code: 'WELCOME20', discount: '20%', color: '#6c5ce7', category: 'First Order', img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=300&fit=crop' },
              { code: 'KIDS15', discount: '15%', color: '#00b894', category: 'Kids Items', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=300&h=300&fit=crop' },
              { code: 'BEAUTY25', discount: '25%', color: '#e17055', category: 'All Beauty', img: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=300&h=300&fit=crop' },
            ].map(offer => (
              <div key={offer.code} className="offer-card" style={{ '--offer-color': offer.color }}>
                <img src={offer.img} alt={offer.category} />
                <div className="offer-info">
                  <p className="offer-category">{offer.category}</p>
                  <h3>Up to -{offer.discount}</h3>
                  <div className="coupon-code">
                    <span>Code:</span> <strong>{offer.code}</strong>
                  </div>
                  <Link to="/cart" className="btn btn-sm btn-outline-white">Use Code</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
