import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';

// ─── Public ─────────────────────────────────────────────────

/**
 * Get all active products. Optionally filter by category.
 */
export const getProducts = async (category) => {
  const filter = { active: true };
  if (category) {
    filter.category = category;
  }
  return Product.find(filter).sort({ createdAt: -1 });
};

/**
 * Get all active featured products.
 */
export const getFeaturedProducts = async () => {
  return Product.find({ active: true, featured: true }).sort({ createdAt: -1 });
};

/**
 * Get a single active product by slug.
 * Returns null if not found or inactive.
 */
export const getProductBySlug = async (slug) => {
  return Product.findOne({ slug, active: true });
};

// ─── Admin ───────────────────────────────────────────────────

/**
 * Get all products (regardless of active status).
 */
export const getAllProducts = async () => {
  return Product.find().sort({ createdAt: -1 });
};

/**
 * Get a product by its MongoDB _id.
 */
export const getProductById = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return product;
};

/**
 * Create a new product.
 */
export const createProduct = async (data) => {
  return Product.create(data);
};

/**
 * Update an existing product by ID.
 * Returns null if not found.
 */
export const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return product;
};

/**
 * Soft-delete a product by setting active to false.
 */
export const deleteProduct = async (id) => {
  const product = await Product.findByIdAndUpdate(
    id,
    { active: false },
    { new: true }
  );
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return product;
};
