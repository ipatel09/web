import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';
import { deleteUploadedFile } from '../config/multer.js';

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
 * Cleans up orphaned image files from previous version.
 */
export const updateProduct = async (id, data) => {
  // Fetch existing product before updating to detect removed images
  const existing = await Product.findById(id);

  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // Clean up orphaned images — files that were in the old set but not in the new set
  if (existing && Array.isArray(data.images) && Array.isArray(existing.images)) {
    const oldImages = existing.images.filter(
      (img) => img.startsWith('/uploads/') && !data.images.includes(img)
    );
    oldImages.forEach(deleteUploadedFile);
  }

  return product;
};

/**
 * Soft-delete a product by setting active to false.
 * Cleans up uploaded image files.
 */
export const deleteProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // Clean up uploaded image files
  if (Array.isArray(product.images)) {
    product.images
      .filter((img) => img.startsWith('/uploads/'))
      .forEach(deleteUploadedFile);
  }

  product.active = false;
  await product.save();
  return product;
};
