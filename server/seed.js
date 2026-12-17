import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';

dotenv.config({ path: new URL('./.env', import.meta.url) });
const imageBase = process.env.IMAGE_BASE_URL || 'http://localhost:5173';
const pictures = {
  'Fresh Pomfret': 'pomfret.png',
  'Seer Fish': 'seer-fish.png',
  'Sardines': 'sardines.png',
  'Mussels': 'mussels.png',
  'Clams': 'shellfish.png',
  'Tiger Prawns': 'prawns.png',
  'White Prawns': 'white-prawns.png',
  'Blue Swimmer Crab': 'crab.png'
};
const samples = [
  { name: 'Fresh Pomfret', description: 'Whole pomfret with a mild taste and firm texture.', category: 'Fresh Fish', price: 620, stock: 12 },
  { name: 'Seer Fish', description: 'Firm fish steaks suited to curries and pan frying.', category: 'Fresh Fish', price: 790, stock: 8 },
  { name: 'Sardines', description: 'Small whole fish with a rich, distinctive flavour.', category: 'Fresh Fish', price: 240, stock: 4 },
  { name: 'Mussels', description: 'Shellfish suitable for steaming and seafood dishes.', category: 'Shellfish', price: 360, stock: 6 },
  { name: 'Clams', description: 'Small shellfish for broths and coastal recipes.', category: 'Shellfish', price: 320, stock: 0 },
  { name: 'Tiger Prawns', description: 'Large prawns suitable for grilling or curry.', category: 'Prawns', price: 850, stock: 5 },
  { name: 'White Prawns', description: 'Tender prawns for stir fries and curries.', category: 'Prawns', price: 580, stock: 9 },
  { name: 'Blue Swimmer Crab', description: 'Whole crab for soups and traditional crab dishes.', category: 'Crab', price: 690, stock: 3 }
].map(product => ({ ...product, imageUrl: `${imageBase}/images/${pictures[product.name]}` }));

try {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in server/.env');
  await mongoose.connect(process.env.MONGODB_URI);
  const count = await Product.countDocuments();
  if (count) console.log(`Database already has ${count} products. Nothing was changed.`);
  else { await Product.insertMany(samples); console.log(`Added ${samples.length} sample products.`); }
} catch (error) { console.error(error.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
