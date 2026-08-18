const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
// Serve uploaded product images (e.g. http://localhost:5000/pictures/169...-name.jpg)    
app.use('/pictures', express.static(__dirname + '/pictures'));

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  //seve the frontend application for any route that is not handled by the backend
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
  });
}

mongoose.connect('mongodb://localhost:27017/Yoman').then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});

const productsRouter = require('./routes/productsRouter');
app.use('/products', productsRouter);

const contactRouter = require('./routes/contactRouter');
app.use('/contacts', contactRouter);

const adminRouter = require('./routes/adminRouter');
app.use('/admin', adminRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});