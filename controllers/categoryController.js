const asyncHandler = require("express-async-handler");
const slugify = require("slugify");
const Category = require("../models/Category");

const getCategories = asyncHandler(async (req, res) => {
  const { type } = req.query;
  const query = type ? { type } : {};
  const categories = await Category.find(query).sort({ name: 1 });
  res.json({ success: true, data: categories });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, type, description } = req.body;
  const slug = slugify(name, { lower: true, strict: true });
  const category = await Category.create({ name, slug, type, description });
  res.status(201).json({ success: true, data: category });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }
  await category.deleteOne();
  res.json({ success: true, message: "Category deleted" });
});

module.exports = { getCategories, createCategory, deleteCategory };
