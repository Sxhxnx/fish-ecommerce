import { useState } from 'react';
import { categories } from './CategoryGrid.jsx';

export const emptyProduct = { name: '', description: '', category: '', price: '', imageUrl: '', stock: '' };
function validate(product) {
  const errors = {};
  for (const field of ['name', 'description', 'category', 'imageUrl']) {
    if (!String(product[field]).trim()) errors[field] = 'This field is required.';
  }
  if (product.category && !categories.includes(product.category)) errors.category = 'Choose a listed category.';
  if (!product.price || !Number.isFinite(Number(product.price)) || Number(product.price) <= 0) errors.price = 'Enter a price greater than zero.';
  if (product.stock === '' || !Number.isInteger(Number(product.stock)) || Number(product.stock) < 0) errors.stock = 'Enter a whole number of zero or more.';
  try { if (!['http:', 'https:'].includes(new URL(product.imageUrl).protocol)) errors.imageUrl = 'Use an HTTP or HTTPS URL.'; }
  catch { if (product.imageUrl) errors.imageUrl = 'Enter a valid image URL.'; }
  return errors;
}

export default function ProductForm({ initialProduct, onSave, onCancel }) {
  const [product, setProduct] = useState(initialProduct);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  function change(event) {
    const { name, value } = event.target;
    setProduct(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
  }
  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const nextErrors = validate(product);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    try {
      const saved = await onSave({ ...product, price: Number(product.price), stock: Number(product.stock) });
      if (saved && !initialProduct._id) setProduct(emptyProduct);
    } finally { setSaving(false); }
  }
  const textFields = [
    ['name', 'Product name', 'e.g. Fresh pomfret'],
    ['price', 'Price (₹)', 'e.g. 450'],
    ['stock', 'Stock quantity', 'e.g. 12'],
    ['imageUrl', 'Image URL', 'https://example.com/fish.jpg']
  ];
  return <form onSubmit={submit} noValidate><h3>{initialProduct._id ? 'Edit product' : 'Add a product'}</h3>
    {textFields.slice(0, 1).map(([name, label, placeholder]) => <label className="field" key={name} htmlFor={name}>{label}<input id={name} name={name} value={product[name]} placeholder={placeholder} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />{errors[name] && <small id={`${name}-error`} className="field-error">{errors[name]}</small>}</label>)}
    <label className="field" htmlFor="description">Description<textarea id="description" name="description" value={product.description} placeholder="Describe the product" onChange={change} aria-invalid={!!errors.description} aria-describedby={errors.description ? 'description-error' : undefined} />{errors.description && <small id="description-error" className="field-error">{errors.description}</small>}</label>
    <label className="field" htmlFor="category">Category<select id="category" name="category" value={product.category} onChange={change} aria-invalid={!!errors.category} aria-describedby={errors.category ? 'category-error' : undefined}><option value="">Select a category</option>{categories.map(category => <option key={category}>{category}</option>)}</select>{errors.category && <small id="category-error" className="field-error">{errors.category}</small>}</label>
    {textFields.slice(1).map(([name, label, placeholder]) => <label className="field" key={name} htmlFor={name}>{label}<input id={name} name={name} type={name === 'price' || name === 'stock' ? 'number' : 'url'} min={name === 'price' ? '0.01' : name === 'stock' ? '0' : undefined} step={name === 'price' ? '0.01' : name === 'stock' ? '1' : undefined} value={product[name]} placeholder={placeholder} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />{errors[name] && <small id={`${name}-error`} className="field-error">{errors[name]}</small>}</label>)}
    <div className="form-actions"><button className="primary-button" type="submit" disabled={saving}>{saving ? 'Saving…' : initialProduct._id ? 'Save changes' : 'Add product'}</button>{initialProduct._id && <button type="button" className="text-button" onClick={onCancel}>Cancel edit</button>}</div>
  </form>;
}
