import mongoose from 'mongoose';

export const categories = ['Fresh Fish', 'Shellfish', 'Prawns', 'Crab'];
export function validImageUrl(value) {
  try { return ['http:', 'https:'].includes(new URL(value).protocol); }
  catch { return false; }
}
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: categories },
  price: { type: Number, required: true, min: [0.01, 'Price must be greater than zero'] },
  imageUrl: { type: String, required: true, trim: true, validate: { validator: validImageUrl, message: 'Image URL must use HTTP or HTTPS' } },
  stock: { type: Number, required: true, min: [0, 'Stock cannot be negative'], validate: { validator: Number.isInteger, message: 'Stock must be a whole number' } }
}, { timestamps: true });
export default mongoose.model('Product', productSchema);
