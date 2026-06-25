import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data/products';
import './HeroBanner.css';

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % heroSlides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + heroSlides.length) % heroSlides.length), [current, goTo]);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const slide = heroSlides[current];

  return (
    <div className="hero-banner">
      {heroSlides.map((s, i) => (
        <div key={s.id} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img src={s.image} alt={s.title} className="hero-image" />
          <div className="hero-overlay" style={{ background: `${s.color}80` }} />
        </div>
      ))}

      <div className={`hero-content ${slide.color === '#1a1a2e' || slide.color === '#2c2c54' ? 'light' : ''}`}>
        <p className="hero-subtitle">{slide.subtitle}</p>
        <h1 className="hero-title">{slide.title}</h1>
        <p className="hero-description">{slide.description}</p>
        <Link to={slide.link} className="btn btn-hero">{slide.cta}</Link>
      </div>

      <button className="hero-nav hero-prev" onClick={prev}>
        <span className="material-icons">chevron_left</span>
      </button>
      <button className="hero-nav hero-next" onClick={next}>
        <span className="material-icons">chevron_right</span>
      </button>

      <div className="hero-dots">
        {heroSlides.map((_, i) => (
          <button key={i} className={`hero-dot ${i === current ? 'active' : ''}`} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
