import asyncHandler from '../utils/asyncHandler.js';
import Product from '../models/Product.js';

/**
 * @desc    Get all products with filters
 * @route   GET /api/products
 * @access  Public
 * @query   category, gender, minPrice, maxPrice
 */
export const getProducts = asyncHandler(async (req, res) => {
  const filters = {};

  // Filter by category
  if (req.query.category) {
    filters.category = req.query.category.toLowerCase();
  }

  // Filter by gender
  if (req.query.gender) {
    filters.gender = req.query.gender.toLowerCase();
  }

  // Filter by price range
  if (req.query.minPrice || req.query.maxPrice) {
    filters.price = {};
    if (req.query.minPrice) {
      filters.price.$gte = Number(req.query.minPrice);
    }
    if (req.query.maxPrice) {
      filters.price.$lte = Number(req.query.maxPrice);
    }
  }

  // Search by name (optional)
  if (req.query.search) {
    filters.name = { $regex: req.query.search, $options: 'i' };
  }

  const products = await Product.find(filters).sort({ createdAt: -1 });

  res.json(products);
});

/**
 * @desc    Get single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

/**
 * @desc    Create a product
 * @route   POST /api/products
 * @access  Private/Admin
 */
export const createProduct = asyncHandler(async (req, res) => {
  const { name, price, image, category, gender, description, stock, sizes, colors } = req.body;

  if (!name || !price) {
    res.status(400);
    throw new Error('Please provide name and price');
  }

  const product = await Product.create({
    name,
    price,
    image,
    category,
    gender,
    description,
    stock,
    sizes,
    colors
  });

  res.status(201).json(product);
});

/**
 * @desc    Update a product
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json(updatedProduct);
});

/**
 * @desc    Delete a product
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await Product.findByIdAndDelete(req.params.id);

  res.json({ message: 'Product deleted successfully' });
});

