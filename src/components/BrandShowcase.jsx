import { Link } from 'react-router-dom';
import { featuredBrands } from '../data/products';
import './BrandShowcase.css';

export default function BrandShowcase() {
  return (
    <section className="brand-showcase">
      <div className="container">
        <div className="section-header">
          <h2>Top Brands</h2>
          <p>Discover your favorite brand</p>
          <Link to="/brands" className="see-all-link">See all brands →</Link>
        </div>
        <div className="brand-grid">
          {featuredBrands.map(brand => (
            <Link key={brand.id} to={brand.link} className="brand-card">
              <img src={brand.image} alt={brand.name} loading="lazy" />
              <div className="brand-overlay">
                <span>{brand.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
