import { useState } from 'react';
import './ProductFilters.css';

const SIZES = ['XS','S','M','L','XL','XXL','36','37','38','39','40','41','42','43','44'];
const COLORS = ['Black','White','Beige','Navy','Red','Pink','Blue','Green','Brown','Gray'];
const PRICE_RANGES = [
  { label: 'Under €30', min: 0, max: 30 },
  { label: '€30 – €60', min: 30, max: 60 },
  { label: '€60 – €100', min: 60, max: 100 },
  { label: '€100 – €200', min: 100, max: 200 },
  { label: 'Over €200', min: 200, max: Infinity },
];

export default function ProductFilters({ filters, onChange, onClose }) {
  const [open, setOpen] = useState({ price: true, size: true, color: true, brand: true, discount: false });

  const toggle = key => setOpen(prev => ({ ...prev, [key]: !prev[key] }));

  const handlePrice = (range) => {
    onChange({ ...filters, priceRange: filters.priceRange?.label === range.label ? null : range });
  };

  const handleSize = (size) => {
    const sizes = filters.sizes || [];
    onChange({ ...filters, sizes: sizes.includes(size) ? sizes.filter(s => s !== size) : [...sizes, size] });
  };

  const handleColor = (color) => {
    const colors = filters.colors || [];
    onChange({ ...filters, colors: colors.includes(color) ? colors.filter(c => c !== color) : [...colors, color] });
  };

  const handleSort = (sort) => onChange({ ...filters, sort });
  const handleDiscount = () => onChange({ ...filters, onSaleOnly: !filters.onSaleOnly });
  const handleNew = () => onChange({ ...filters, newOnly: !filters.newOnly });
  const clearAll = () => onChange({ sort: 'featured' });

  const activeCount = [filters.priceRange, ...(filters.sizes || []), ...(filters.colors || []), filters.onSaleOnly, filters.newOnly].filter(Boolean).length;

  return (
    <aside className="filters-panel">
      <div className="filters-header">
        <h3>Filters {activeCount > 0 && <span className="filter-badge">{activeCount}</span>}</h3>
        {activeCount > 0 && <button className="clear-filters" onClick={clearAll}>Clear all</button>}
        {onClose && <button className="close-filters" onClick={onClose}><span className="material-icons">close</span></button>}
      </div>

      <div className="filter-group">
        <button className="filter-toggle" onClick={() => toggle('sort')}>
          Sort By <span className="material-icons">{open.sort ? 'expand_less' : 'expand_more'}</span>
        </button>
        {open.sort !== false && (
          <div className="filter-options">
            {[
              { value: 'featured', label: 'Featured' },
              { value: 'newest', label: 'Newest First' },
              { value: 'price-asc', label: 'Price: Low to High' },
              { value: 'price-desc', label: 'Price: High to Low' },
              { value: 'discount', label: 'Biggest Discount' },
              { value: 'rating', label: 'Top Rated' },
            ].map(opt => (
              <label key={opt.value} className="filter-radio">
                <input type="radio" name="sort" checked={(filters.sort || 'featured') === opt.value} onChange={() => handleSort(opt.value)} />
                {opt.label}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <button className="filter-toggle" onClick={() => toggle('special')}>
          Special Offers
        </button>
        <div className="filter-options">
          <label className="filter-checkbox">
            <input type="checkbox" checked={!!filters.onSaleOnly} onChange={handleDiscount} /> On Sale
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={!!filters.newOnly} onChange={handleNew} /> New Arrivals
          </label>
        </div>
      </div>

      <div className="filter-group">
        <button className="filter-toggle" onClick={() => toggle('price')}>
          Price Range <span className="material-icons">{open.price ? 'expand_less' : 'expand_more'}</span>
        </button>
        {open.price && (
          <div className="filter-options">
            {PRICE_RANGES.map(range => (
              <label key={range.label} className="filter-checkbox">
                <input type="checkbox" checked={filters.priceRange?.label === range.label} onChange={() => handlePrice(range)} />
                {range.label}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <button className="filter-toggle" onClick={() => toggle('size')}>
          Size <span className="material-icons">{open.size ? 'expand_less' : 'expand_more'}</span>
        </button>
        {open.size && (
          <div className="filter-options size-grid">
            {SIZES.map(size => (
              <button key={size} className={`size-filter-btn ${(filters.sizes || []).includes(size) ? 'active' : ''}`} onClick={() => handleSize(size)}>
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <button className="filter-toggle" onClick={() => toggle('color')}>
          Color <span className="material-icons">{open.color ? 'expand_less' : 'expand_more'}</span>
        </button>
        {open.color && (
          <div className="filter-options color-grid">
            {COLORS.map(color => (
              <button key={color} className={`color-filter-btn ${(filters.colors || []).includes(color) ? 'active' : ''}`} onClick={() => handleColor(color)} title={color}>
                <span className="color-swatch" style={{ background: colorMap[color] || '#ccc' }} />
                <span>{color}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

const colorMap = {
  'Black': '#1a1a1a', 'White': '#f5f5f5', 'Navy': '#1a237e', 'Beige': '#f5f0e8',
  'Red': '#c62828', 'Pink': '#f06292', 'Blue': '#1565c0', 'Green': '#2e7d32',
  'Brown': '#6d4c41', 'Gray': '#757575',
};
