import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const blank = { name: '', description: '', category: '', price: '', imageUrl: '', stock: '' };
const categories = ['Fresh Fish', 'Shellfish', 'Prawns', 'Crab'];
function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  async function load() {
    setLoading(true);
    try { const response = await fetch('/api/products'); if (!response.ok) throw new Error('Could not load products'); setProducts(await response.json()); setError(''); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  function validate() {
    if (Object.values(form).some(value => String(value).trim() === '')) return 'Complete every product field.';
    if (!Number.isFinite(Number(form.price)) || Number(form.price) < 0) return 'Enter a valid price of 0 or more.';
    if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) return 'Enter a whole stock quantity of 0 or more.';
    try { new URL(form.imageUrl); } catch { return 'Enter a valid image URL.'; }
    return '';
  }
  async function save(event) {
    event.preventDefault(); setMessage('');
    const issue = validate(); if (issue) return setError(issue);
    try {
      const response = await fetch(editing ? `/api/products/${editing}` : '/api/products', { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.message || 'Could not save product');
      setMessage(editing ? 'Product updated.' : 'Product added.'); setError(''); setForm(blank); setEditing(null); await load();
    } catch (e) { setError(e.message); }
  }
  function edit(product) { setEditing(product._id); setForm({ name: product.name, description: product.description, category: product.category, price: product.price, imageUrl: product.imageUrl, stock: product.stock }); document.getElementById('manage').scrollIntoView({ behavior: 'smooth' }); }
  async function remove(product) {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try { const response = await fetch(`/api/products/${product._id}`, { method: 'DELETE' }); const data = await response.json(); if (!response.ok) throw new Error(data.message); setMessage('Product deleted.'); setError(''); await load(); }
    catch (e) { setError(e.message); }
  }
  return <><header className="header"><a className="brand" href="#top">TIDE<span>&</span>TABLE</a><nav><a href="#categories">Categories</a><a href="#featured">Fresh catch</a><a href="#manage">Manage products</a></nav></header><main id="top"><section className="hero"><div className="heroText"><p className="eyebrow">THE DAY'S FRESHEST CATCH</p><h1>Seafood worth<br/><em>coming home for.</em></h1><p>Explore fresh fish and seafood, simply presented for every table.</p><a className="button" href="#featured">Explore the catch <span>↗</span></a></div><div className="heroArt"><div className="heroCircle">FRESH<br/>FROM<br/>THE SEA<span>✦</span></div></div></section><section id="categories" className="section"><div className="sectionTitle"><p className="eyebrow">EXPLORE BY TYPE</p><h2>From sea to table</h2></div><div className="categories">{categories.map((name, i) => <div className="category" key={name}><span>{['◈','✧','❋','✺'][i]}</span><h3>{name}</h3><p>Explore our selection →</p></div>)}</div></section><section id="featured" className="section featured"><div className="sectionTitle"><p className="eyebrow">THE COLLECTION</p><h2>Fresh catch</h2><p>Products shown here come directly from our store database.</p></div>{loading ? <p>Loading products…</p> : products.length ? <div className="grid">{products.map(product => <article className="card" key={product._id}><img src={product.imageUrl} alt={product.name}/><div className="cardBody"><span className="tag">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="cardBottom"><strong>₹{Number(product.price).toFixed(2)}</strong><span>{product.stock > 0 ? 'In stock' : 'Out of stock'}</span></div></div></article>)}</div> : <p>No products yet. Add the first catch below.</p>}</section><section id="manage" className="section manage"><div className="sectionTitle"><p className="eyebrow">PRODUCT MANAGEMENT</p><h2>Manage the catch</h2></div>{error && <p className="notice error" role="alert">{error}</p>}{message && <p className="notice success" role="status">{message}</p>}<div className="manageGrid"><form onSubmit={save}><h3>{editing ? 'Edit product' : 'Add a product'}</h3>{Object.keys(blank).map(key => <label key={key}>{({imageUrl:'Image URL',stock:'Stock quantity'})[key] || key[0].toUpperCase()+key.slice(1)}{key === 'description' ? <textarea required value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}/> : <input required type={key === 'price' || key === 'stock' ? 'number' : key === 'imageUrl' ? 'url' : 'text'} min={key === 'price' || key === 'stock' ? '0' : undefined} step={key === 'price' ? '0.01' : key === 'stock' ? '1' : undefined} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}/>}</label>)}<button className="button" type="submit">{editing ? 'Save changes' : 'Add product'} ↗</button>{editing && <button className="cancel" type="button" onClick={() => { setEditing(null); setForm(blank); }}>Cancel edit</button>}</form><div className="productList"><h3>All products <span>({products.length})</span></h3>{loading ? <p>Loading…</p> : products.length ? products.map(product => <div className="listItem" key={product._id}><img src={product.imageUrl} alt=""/><div><strong>{product.name}</strong><small>{product.category} · ₹{Number(product.price).toFixed(2)} · Stock {product.stock}</small></div><button onClick={() => edit(product)}>Edit</button><button onClick={() => remove(product)}>Delete</button></div>) : <p>No products added yet.</p>}</div></div></section></main><footer><strong>TIDE & TABLE</strong><p>Fresh seafood for every table.</p><p>Contact: hello@tideandtable.example</p></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
