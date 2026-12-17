import { useState } from 'react';
import { stockLabel } from './ProductCard.jsx';
function Thumbnail({ product }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span className="list-thumbnail fallback">No image</span> : <img className="list-thumbnail" src={product.imageUrl} alt="" onError={() => setFailed(true)} />;
}
export default function ProductList({ products, loading, onEdit, onDelete }) {
  return <div className="product-list"><h3>All products <span>({products.length})</span></h3>
    {loading ? <p role="status">Loading products…</p> : products.length ? products.map(product => <div className="list-row" key={product._id}><Thumbnail product={product} />
      <div className="list-info"><strong>{product.name}</strong><small>{product.category} · ₹{Number(product.price).toFixed(2)} · {stockLabel(product.stock)}</small></div>
      <div className="list-actions"><button type="button" onClick={() => onEdit(product)}>Edit</button><button type="button" onClick={() => onDelete(product)}>Delete</button></div>
    </div>) : <p>No products to manage yet.</p>}
  </div>;
}
