import { useState, useMemo } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import { products, brands } from '../data/products';
import './ProductsPage.css';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function ProductsPage() {
  const { category } = useParams();
  const query = useQuery();
  const subFromUrl = query.get('sub');
  const [filters, setFilters] = useState({ sort: 'featured' });
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const filtered = useMemo(() => {
    let list = [...products];

    // Category filter
    if (category === 'sale') list = list.filter(p => p.discount > 0);
    else if (category === 'sport') list = list.filter(p => p.subcategory === 'Sportswear');
    else if (category === 'beauty') list = list.filter(p => p.category === 'beauty');
    else if (category === 'kids') list = list.filter(p => p.category === 'kids');
    else if (category === 'women') list = list.filter(p => p.category === 'women');
    else if (category === 'men') list = list.filter(p => p.category === 'men');
    else if (category === 'premium') list = list.filter(p => p.price > 150);

    // Sub-category
    if (subFromUrl) list = list.filter(p => p.subcategory === subFromUrl);

    // Price range
    if (filters.priceRange) list = list.filter(p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);

    // Sizes
    if (filters.sizes?.length) list = list.filter(p => filters.sizes.some(s => p.sizes.includes(s)));

    // Colors
    if (filters.colors?.length) list = list.filter(p => filters.colors.some(c => p.colors.includes(c)));

    // On sale only
    if (filters.onSaleOnly) list = list.filter(p => p.discount > 0);

    // New only
    if (filters.newOnly) list = list.filter(p => p.isNew);

    // Sort
    switch (filters.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'newest': list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'discount': list.sort((a, b) => b.discount - a.discount); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return list;
  }, [category, subFromUrl, filters]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const categoryTitle = {
    women: "Women's Fashion", men: "Men's Fashion", kids: 'Kids',
    sport: 'Sport', beauty: 'Beauty', sale: '🔥 Sale', premium: 'Premium',
  }[category] || 'All Products';

  const breadcrumb = [
    { label: 'Home', path: '/' },
    { label: categoryTitle, path: `/products/${category}` },
    ...(subFromUrl ? [{ label: subFromUrl, path: `#` }] : []),
  ];

  const handleFiltersChange = (f) => { setFilters(f); setPage(1); };

  return (
    <div className="products-page">
      <div className="page-hero" style={{ background: category === 'sale' ? 'linear-gradient(135deg, #ff6b6b, #ee5a24)' : 'linear-gradient(135deg, #667eea, #764ba2)' }}>
        <div className="container">
          <nav className="breadcrumb">
            {breadcrumb.map((b, i) => (
              <span key={b.label}>
                {i > 0 && <span className="breadcrumb-sep">›</span>}
                {i < breadcrumb.length - 1 ? <Link to={b.path}>{b.label}</Link> : <span>{b.label}</span>}
              </span>
            ))}
          </nav>
          <h1>{subFromUrl || categoryTitle}</h1>
          <p>{filtered.length} products found</p>
        </div>
      </div>

      <div className="container">
        <div className="products-layout">
          <aside className={`filters-sidebar ${showMobileFilters ? 'mobile-open' : ''}`}>
            <ProductFilters filters={filters} onChange={handleFiltersChange} onClose={() => setShowMobileFilters(false)} />
          </aside>

          <main className="products-main">
            <div className="products-toolbar">
              <button className="mobile-filter-btn" onClick={() => setShowMobileFilters(true)}>
                <span className="material-icons">tune</span> Filters
              </button>
              <p className="results-count">{filtered.length} results</p>
            </div>

            {paginated.length === 0 ? (
              <div className="no-results">
                <span className="material-icons">search_off</span>
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
                <button className="btn btn-primary" onClick={() => setFilters({ sort: 'featured' })}>Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {paginated.map(p => <ProductCard key={p.id} product={p} />)}
                </div>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="page-btn">
                      <span className="material-icons">chevron_left</span>
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                      <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                    ))}
                    <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="page-btn">
                      <span className="material-icons">chevron_right</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {showMobileFilters && <div className="mobile-filters-backdrop" onClick={() => setShowMobileFilters(false)} />}
    </div>
  );
}
