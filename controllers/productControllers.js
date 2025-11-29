const Product = require('../models/Product');

const createProduct = async (req, res) => {
    try {
      const product = await Product.create(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: 'pithy error message' });
    }
};

const getAllProducts = async (req, res) => {
try{
    const products = await Product.find();
    res.json(products);
}catch (error) {
    res.status(500).json({ error: `Internal server error, couldn't list products` });
}
}

const getProductById = async (req, res) => {
    async (req, res) => {
        try{
            const product = await Product.findById(req.params.id);
   
            res.json(product);
        }catch (error){
            res.status(404).json({ error: 'Product not found' });
        }
    } 
}

const deleteProduct = async (req, res) => {

        try{
            const removeProduct = await Product.findByIdAndDelete(req.params.id);
            res.json(`Deleted product: ${removeProduct.title}`)
        } catch (error) {
         res.status(404).json({ error: `Couldn't delete product` });
        }
    } 

const updateProduct = async (req, res) => {
    try{
            const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ error: `Couldn't update product` });
        }
        res.json(updatedProduct);
    } catch{
        res.status(404).json({ error: error.message });
    }
}

// controllers/productController.js
const Product = require('../models/Product'); // adjust the path as needed

// GET /api/products
// Supports: category, minPrice, maxPrice, sortBy, page, limit
async function getAllProducts(req, res) {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      sortBy,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice && !isNaN(Number(minPrice))) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice && !isNaN(Number(maxPrice))) {
        filter.price.$lte = Number(maxPrice);
      }

      if (Object.keys(filter.price).length === 0) {
        delete filter.price;
      }
    }

    let sort = {};

    if (sortBy === 'price_asc') {
      sort = { price: 1 };
    } else if (sortBy === 'price_desc') {
      sort = { price: -1 };
    } else {
      sort = { createdAt: -1 };
    }

    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    let query = Product.find(filter);

    query = query.sort(sort);
    query = query.skip(skip).limit(limitNumber);

    const products = await query;

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}

module.exports = {createProduct, getAllProducts, getProductById, deleteProduct, updateProduct};
