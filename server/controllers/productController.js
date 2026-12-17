import mongoose from 'mongoose';
import Product from '../models/Product.js';

const fields = ['name', 'description', 'category', 'price', 'imageUrl', 'stock'];
const productData = body => Object.fromEntries(fields.map(field => [field, body?.[field]]));
function validId(req, res) {
  if (mongoose.isValidObjectId(req.params.id)) return true;
  res.status(400).json({ message: 'Invalid product ID' });
  return false;
}
export async function listProducts(_req, res, next) {
  try { res.json(await Product.find().sort({ createdAt: -1 })); } catch (error) { next(error); }
}
export async function createProduct(req, res, next) {
  try { res.status(201).json(await Product.create(productData(req.body))); } catch (error) { next(error); }
}
export async function getProduct(req, res, next) {
  if (!validId(req, res)) return;
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) { next(error); }
}
export async function updateProduct(req, res, next) {
  if (!validId(req, res)) return;
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    product.set(productData(req.body));
    await product.save();
    res.json(product);
  } catch (error) { next(error); }
}
export async function deleteProduct(req, res, next) {
  if (!validId(req, res)) return;
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (error) { next(error); }
}
