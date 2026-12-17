import ProductCard from './ProductCard.jsx';
export default function ProductGrid({ products, loading, error, retry, onAddToCart }) {
  return <section id="featured" className="section featured reveal-on-scroll"><div className="section-heading"><p className="eyebrow">FROM OUR CATALOGUE</p><h2>Today's selection</h2></div>
    {loading ? <p role="status">Loading products…</p> : error ? <div className="empty-state"><p>{error}</p><button type="button" onClick={retry}>Retry loading</button></div> :
      products.length ? <div className="product-grid">{products.map(product => <ProductCard key={product._id} product={product} onAddToCart={onAddToCart} />)}</div> :
      <div className="empty-state"><h3>No products yet</h3><p>The catalogue is being prepared.</p></div>}
  </section>;
}
