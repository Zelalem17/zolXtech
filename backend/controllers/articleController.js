const asyncHandler = require("express-async-handler");
const slugify = require("slugify");
const Article = require("../models/Article");

// @desc    Get all published articles (supports section, category, tag, search, pagination)
// @route   GET /api/articles?section=article&category=slug&search=term&page=1&limit=9
// @access  Public
const getArticles = asyncHandler(async (req, res) => {
  const { section, category, tag, search, page = 1, limit = 9 } = req.query;

  const query = { status: "published" };
  if (section) query.section = section;
  if (category) query.categories = category;
  if (tag) query.tags = tag;
  if (search) query.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);

  const [articles, total] = await Promise.all([
    Article.find(query)
      .populate("author", "name avatar")
      .populate("categories", "name slug")
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Article.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: articles,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
  });
});

// @desc    Get a single article by slug
// @route   GET /api/articles/:slug
// @access  Public
const getArticleBySlug = asyncHandler(async (req, res) => {
  const article = await Article.findOne({ slug: req.params.slug, status: "published" })
    .populate("author", "name avatar bio")
    .populate("categories", "name slug");

  if (!article) {
    res.status(404);
    throw new Error("Article not found");
  }

  article.views += 1;
  await article.save();

  const related = await Article.find({
    _id: { $ne: article._id },
    categories: { $in: article.categories },
    status: "published",
  })
    .limit(3)
    .select("title slug excerpt heroImage");

  res.json({ success: true, data: article, related });
});

// @desc    Create a new article (draft or published)
// @route   POST /api/articles
// @access  Private/Admin,Editor
const createArticle = asyncHandler(async (req, res) => {
  const body = req.body;
  body.slug = slugify(body.title, { lower: true, strict: true });
  body.author = req.user._id;
  if (body.status === "published") body.publishedAt = new Date();

  const article = await Article.create(body);
  res.status(201).json({ success: true, data: article });
});

// @desc    Update an article
// @route   PUT /api/articles/:id
// @access  Private/Admin,Editor
const updateArticle = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    res.status(404);
    throw new Error("Article not found");
  }

  if (req.body.title) req.body.slug = slugify(req.body.title, { lower: true, strict: true });
  if (req.body.status === "published" && article.status !== "published") {
    req.body.publishedAt = new Date();
  }

  Object.assign(article, req.body);
  await article.save();

  res.json({ success: true, data: article });
});

// @desc    Delete an article
// @route   DELETE /api/articles/:id
// @access  Private/Admin
const deleteArticle = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    res.status(404);
    throw new Error("Article not found");
  }
  await article.deleteOne();
  res.json({ success: true, message: "Article deleted" });
});

module.exports = { getArticles, getArticleBySlug, createArticle, updateArticle, deleteArticle };
