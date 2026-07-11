const asyncHandler = require("express-async-handler");
const Article = require("../models/Article");
const Video = require("../models/Video");

// @route GET /api/search?q=term
// Global search across articles (incl. research/tutorials/productivity) and videos
const globalSearch = asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    res.status(400);
    throw new Error("Search query must be at least 2 characters");
  }

  const [articles, videos] = await Promise.all([
    Article.find({ $text: { $search: q }, status: "published" })
      .select("title slug excerpt section heroImage")
      .limit(10),
    Video.find({ $text: { $search: q } }).select("title slug thumbnail").limit(10),
  ]);

  res.json({ success: true, data: { articles, videos } });
});

module.exports = { globalSearch };
