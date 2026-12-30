import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import CategoryGrid from './components/CategoryGrid.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ProductForm, { emptyProduct } from './components/ProductForm.jsx';
import ProductList from './components/ProductList.jsx';
import DeleteConfirmModal from './components/DeleteConfirmModal.jsx';
import Footer from './components/Footer.jsx';
import CartPanel from './components/CartPanel.jsx';
import { productApi } from './services/productApi.js';

export default function App() {
  const managementPage = window.location.pathname.replace(/\/$/, '') === '/manage';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busyDeleting, setBusyDeleting] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartMessage, setCartMessage] = useState('');

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try { setProducts(await productApi.list()); setLoadError(''); }
    catch { setLoadError('Could not load products. Check the server and try again.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadProducts(); }, [loadProducts]);
  useEffect(() => {
    if (!loading && window.location.hash === '#store-info') {
      document.getElementById('store-info')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [loading]);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sections = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0 });
    sections.forEach(section => observer.observe(section));
    document.documentElement.classList.add('reveal-ready');
    return () => { observer.disconnect(); document.documentElement.classList.remove('reveal-ready'); };
  }, []);

  async function saveProduct(product) {
    try {
      if (editing) await productApi.update(editing._id, product);
      else await productApi.create(product);
      setMessage(editing ? 'Product updated.' : 'Product added.');
      setError('');
      setEditing(null);
      await loadProducts();
      return true;
    } catch (failure) { setError(failure.message); return false; }
  }
  async function deleteProduct() {
    if (busyDeleting) return;
    setBusyDeleting(true);
    try {
      await productApi.remove(deleting._id);
      if (editing?._id === deleting._id) setEditing(null);
      setDeleting(null);
      setMessage('Product deleted.');
      setError('');
      await loadProducts();
    } catch (failure) { setError(failure.message); setDeleting(null); }
    finally { setBusyDeleting(false); }
  }
  function beginEdit(product) { setEditing(product); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function addToCart(product) {
    const current = cart.find(item => item.id === product._id)?.quantity || 0;
    if (current >= product.stock) {
      setCartMessage(`Only ${product.stock} available for ${product.name}.`);
      return;
    }
    setCart(items => current
      ? items.map(item => item.id === product._id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { id: product._id, quantity: 1 }]);
    setCartMessage(`${product.name} successfully added to cart.`);
  }

  return <><Navbar managementPage={managementPage} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onCartClick={() => setCartOpen(true)} /><main id="top">{managementPage ?
    <section id="manage" className="section management"><div className="section-heading"><p className="eyebrow">PRODUCT MANAGEMENT</p><h2>Manage the catalogue</h2><p>Add, update or remove products shown on the storefront.</p></div>
      {message && <p className="notice success" role="status" aria-live="polite">{message}</p>}
      {error && <p className="notice error" role="alert">{error}</p>}
      {loadError && <p className="notice error" role="alert">{loadError} <button type="button" onClick={loadProducts}>Retry</button></p>}
      <div className="management-layout"><ProductForm key={editing?._id || 'new'} initialProduct={editing || emptyProduct} onSave={saveProduct} onCancel={() => setEditing(null)} />
        <ProductList products={products} loading={loading} onEdit={beginEdit} onDelete={setDeleting} /></div>
    </section> : <><Hero /><CategoryGrid />{cartMessage && <p className="cart-message" role="status" aria-live="polite">{cartMessage}</p>}<ProductGrid products={products} loading={loading} error={loadError} retry={loadProducts} onAddToCart={addToCart} /></>}</main><Footer />
    {deleting && <DeleteConfirmModal product={deleting} deleting={busyDeleting} onCancel={() => setDeleting(null)} onConfirm={deleteProduct} />}
    {cartOpen && <CartPanel items={cart} products={products} onClose={() => setCartOpen(false)} onRemove={id => setCart(items => items.filter(item => item.id !== id))} />}
  </>;
}
