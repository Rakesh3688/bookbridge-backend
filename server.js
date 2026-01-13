// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import userRoutes from './routes/userRoutes.js';
import bookRoutes from './routes/bookRoutes.js';

dotenv.config();

const app = express();

// ===== MIDDLEWARE =====
// Fixed: Using app.use(cors()) without arguments allows ALL origins.
// This is the best way to fix "Failed to fetch" during development.
app.use(cors()); 

app.use(express.json()); // parse JSON

// ===== DATABASE =====
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ===== ROUTES =====
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);

// ===== TEST ROUTE =====
// This matches your frontend fetch request
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working! Test successful.' });
});

// ===== ROOT ROUTE =====
app.get('/', (req, res) => res.send('API is running!'));

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`👉 Test the API here: http://localhost:${PORT}/api/test`);
});

