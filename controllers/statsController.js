const asyncHandler = require("express-async-handler");
const Article = require("../models/Article");
const Video = require("../models/Video");
const Subscriber = require("../models/Subscriber");
const Comment = require("../models/Comment");

// @route GET /api/stats  - public counts for homepage
const getPublicStats = asyncHandler(async (req, res) => {
  const [articleCount, videoCount, subscriberCount] = await Promise.all([
    Article.countDocuments({ status: "published" }),
    Video.countDocuments(),
    Subscriber.countDocuments({ isActive: true }),
  ]);
  res.json({ success: true, data: { articleCount, videoCount, subscriberCount } });
});

// @route GET /api/stats/admin - admin dashboard overview
const getAdminStats = asyncHandler(async (req, res) => {
  const [articleCount, draftCount, videoCount, subscriberCount, pendingComments] = await Promise.all([
    Article.countDocuments({ status: "published" }),
    Article.countDocuments({ status: "draft" }),
    Video.countDocuments(),
    Subscriber.countDocuments({ isActive: true }),
    Comment.countDocuments({ status: "pending" }),
  ]);
  res.json({
    success: true,
    data: { articleCount, draftCount, videoCount, subscriberCount, pendingComments },
  });
});

module.exports = { getPublicStats, getAdminStats };
