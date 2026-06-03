import * as productService from '../services/products.service.js';
import AppError from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

// ─── Public ─────────────────────────────────────────────────

export const getProducts = catchAsync(async (req, res) => {
  const { category } = req.query;
  const products = await productService.getProducts(category);
  res.json({ success: true, data: products, message: 'Products fetched successfully' });
});

export const getFeaturedProducts = catchAsync(async (req, res) => {
  const products = await productService.getFeaturedProducts();
  res.json({ success: true, data: products, message: 'Featured products fetched successfully' });
});

export const getProductBySlug = catchAsync(async (req, res) => {
  const product = await productService.getProductBySlug(req.params.slug);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  res.json({ success: true, data: product, message: 'Product fetched successfully' });
});

// ─── Admin ───────────────────────────────────────────────────

export const getAllProducts = catchAsync(async (req, res) => {
  const products = await productService.getAllProducts();
  res.json({ success: true, data: products, message: 'All products fetched successfully' });
});

export const getProductById = catchAsync(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  res.json({ success: true, data: product, message: 'Product fetched successfully' });
});

export const createProduct = catchAsync(async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({ success: true, data: product, message: 'Product created successfully' });
});

export const updateProduct = catchAsync(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  res.json({ success: true, data: product, message: 'Product updated successfully' });
});

export const deleteProduct = catchAsync(async (req, res) => {
  const product = await productService.deleteProduct(req.params.id);
  res.json({ success: true, data: product, message: 'Product deleted successfully' });
});
