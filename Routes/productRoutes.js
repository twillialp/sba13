const express = require('express');
const { createProduct, updateProduct, deleteProduct, getAllProducts, getProductById } = require('../controllers/productController');

const router = express.Router();

router.post('/api/products', createProduct)

router.get('/api/products', getAllProducts)

router.get('/api/products:id', getProductById)

router.delete('/api/products/:id', deleteProduct)

router.put('/api/products/:id', updateProduct)

module.exports = router;