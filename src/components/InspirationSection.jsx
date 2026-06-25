import { Link } from 'react-router-dom';
import { inspirationContent } from '../data/products';
import './InspirationSection.css';

export default function InspirationSection() {
  return (
    <section className="inspiration-section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Daily Inspo Corner</p>
          <h2>Style Inspiration 24/7</h2>
          <p className="section-subtitle">Discover the season's most wanted looks</p>
        </div>
        <div className="inspiration-grid">
          {inspirationContent.map(item => (
            <Link key={item.id} to={item.link} className="inspiration-card">
              <div className="inspiration-image-wrapper">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="inspiration-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="see-more">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="inspiration-cta">
          <Link to="/inspiration" className="btn btn-outline">See All Inspiration</Link>
        </div>
      </div>
    </section>
  );
}
