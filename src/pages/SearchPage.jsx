import { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './SearchPage.css';

export default function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get('q') || '';
  const [input, setInput] = useState(searchQuery);

  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.colors.some(c => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) navigate(`/search?q=${encodeURIComponent(input)}`);
  };

  const suggestions = ['dresses', 'nike', 'sneakers', 'jeans', 'bags', 'jackets', 'boots'];

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-hero">
          <h1>Search</h1>
          <form onSubmit={handleSearch} className="search-hero-form">
            <span className="material-icons">search</span>
            <input autoFocus value={input} onChange={e => setInput(e.target.value)} placeholder="Search products, brands..." className="search-hero-input" />
            {input && <button type="button" className="clear-input" onClick={() => { setInput(''); }}><span className="material-icons">close</span></button>}
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          {!searchQuery && (
            <div className="search-suggestions">
              <p>Popular searches:</p>
              <div className="suggestion-tags">
                {suggestions.map(s => (
                  <button key={s} className="suggestion-tag" onClick={() => navigate(`/search?q=${s}`)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {searchQuery && (
          <>
            <div className="search-results-header">
              <p><strong>{results.length}</strong> results for &quot;<strong>{searchQuery}</strong>&quot;</p>
            </div>

            {results.length === 0 ? (
              <div className="no-results">
                <span className="material-icons">search_off</span>
                <h3>No results found for &quot;{searchQuery}&quot;</h3>
                <p>Try different keywords or browse our categories</p>
                <div className="no-results-suggestions">
                  {suggestions.map(s => (
                    <button key={s} className="suggestion-tag" onClick={() => navigate(`/search?q=${s}`)}>{s}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="product-grid">
                {results.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
