import { useEffect, useRef } from 'react';

export default function CartPanel({ items, products, onClose, onRemove }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    function onKeyDown(event) { if (event.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
  return <div className="cart-backdrop" onMouseDown={onClose}><aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" onMouseDown={event => event.stopPropagation()}>
    <div className="cart-heading"><h2 id="cart-title">Your cart</h2><button ref={closeRef} type="button" onClick={onClose}>Close</button></div>
    {items.length ? <ul>{items.map(item => {
      const product = products.find(entry => entry._id === item.id);
      if (!product) return null;
      return <li key={item.id}><div><strong>{product.name}</strong><small>₹{Number(product.price).toFixed(2)} × {item.quantity}</small></div><button type="button" onClick={() => onRemove(item.id)}>Remove</button></li>;
    })}</ul> : <p>Your cart is empty.</p>}
    {items.length > 0 && <p className="cart-total">Total ₹{items.reduce((sum, item) => {
      const product = products.find(entry => entry._id === item.id);
      return sum + (product ? Number(product.price) * item.quantity : 0);
    }, 0).toFixed(2)}</p>}
  </aside></div>;
}
