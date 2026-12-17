import { useState } from 'react';
export function stockLabel(stock) { return stock === 0 ? 'Out of Stock' : stock <= 5 ? 'Low Stock' : 'In Stock'; }
export default function ProductCard({ product, onAddToCart }) {
  const [imageFailed, setImageFailed] = useState(false);
  return <article className="product-card"><div className="product-image">
    {imageFailed ? <div className="image-fallback" role="img" aria-label="Image unavailable">Image unavailable</div> : <img src={product.imageUrl} alt={product.name} onError={() => setImageFailed(true)} />}
  </div><div className="product-details"><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="product-description">{product.description}</p>
    <div className="product-meta"><strong>₹{Number(product.price).toFixed(2)}</strong><span className={`stock stock-${stockLabel(product.stock).toLowerCase().replaceAll(' ', '-')}`}>{stockLabel(product.stock)}</span></div>
    <button className="cart-add" type="button" disabled={product.stock === 0} onClick={() => onAddToCart(product)}>{product.stock === 0 ? 'Out of stock' : 'Add to cart'}</button>
  </div></article>;
}
