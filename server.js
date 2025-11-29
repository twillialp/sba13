
const Schema = mongoose.Schema
const express = require('express');
const {connectDB} = require('./db/connection');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/bookRoutes');
const morgan = require('morgan');

dotenv.config();
connectDB();

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Welcome to Zenith online store');
});

app.use('/products', productRoutes);

app.use(express.json)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});