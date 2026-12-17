import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config({ path: new URL('./.env', import.meta.url) });
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.use(errorHandler);

if (!process.env.MONGODB_URI) {
  console.error('Set MONGODB_URI in server/.env');
  process.exit(1);
}
connectDatabase(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('API ready')))
  .catch(error => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
