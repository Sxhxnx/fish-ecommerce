import dotenv from 'dotenv';
dotenv.config({ path: new URL('./.env', import.meta.url) });
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  imageUrl: { type: String, required: true, trim: true, validate: { validator: value => { try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } }, message: 'Enter a valid HTTP image URL' } },
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger }
}, { timestamps: true });
const Product = mongoose.model('Product', productSchema);
const validId = id => mongoose.isValidObjectId(id);
const fail = (res, error) => res.status(error.name === 'ValidationError' || error.name === 'CastError' ? 400 : 500).json({ message: error.name === 'ValidationError' ? error.message : error.name === 'CastError' ? 'Invalid product data' : 'Database error' });
const fields = ['name', 'description', 'category', 'price', 'imageUrl', 'stock'];
const productData = body => Object.fromEntries(fields.map(field => [field, body[field]]));

app.get('/api/products', async (_req, res) => {
  try { res.json(await Product.find().sort({ createdAt: -1 })); } catch (error) { fail(res, error); }
});
app.post('/api/products', async (req, res) => {
  try { res.status(201).json(await Product.create(productData(req.body))); } catch (error) { fail(res, error); }
});
app.get('/api/products/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID' });
  try { const product = await Product.findById(req.params.id); return product ? res.json(product) : res.status(404).json({ message: 'Product not found' }); } catch (error) { fail(res, error); }
});
app.put('/api/products/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID' });
  try { const product = await Product.findById(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found' }); product.set(productData(req.body)); await product.save(); return res.json(product); } catch (error) { fail(res, error); }
});
app.delete('/api/products/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID' });
  try { const product = await Product.findByIdAndDelete(req.params.id); return product ? res.json({ message: 'Product deleted' }) : res.status(404).json({ message: 'Product not found' }); } catch (error) { fail(res, error); }
});

const port = process.env.PORT || 5000;
if (!process.env.MONGODB_URI) { console.error('Set MONGODB_URI in server/.env'); process.exit(1); }
mongoose.connect(process.env.MONGODB_URI).then(() => app.listen(port, () => console.log(`API running on ${port}`))).catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
