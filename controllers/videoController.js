const asyncHandler = require("express-async-handler");
const slugify = require("slugify");
const Video = require("../models/Video");

// @route   GET /api/videos?category=slug&search=term&featured=true&page=1&limit=9
const getVideos = asyncHandler(async (req, res) => {
  const { category, search, featured, page = 1, limit = 9 } = req.query;

  const query = {};
  if (category) query.categories = category;
  if (featured) query.isFeatured = featured === "true";
  if (search) query.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);

  const [videos, total] = await Promise.all([
    Video.find(query).populate("categories", "name slug").sort({ publishedAt: -1 }).skip(skip).limit(Number(limit)),
    Video.countDocuments(query),
  ]);

  res.json({ success: true, data: videos, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
});

const getVideoBySlug = asyncHandler(async (req, res) => {
  const video = await Video.findOne({ slug: req.params.slug }).populate("categories", "name slug");
  if (!video) {
    res.status(404);
    throw new Error("Video not found");
  }
  video.views += 1;
  await video.save();

  const related = await Video.find({ _id: { $ne: video._id }, categories: { $in: video.categories } }).limit(4);
  res.json({ success: true, data: video, related });
});

const createVideo = asyncHandler(async (req, res) => {
  const body = req.body;
  body.slug = slugify(body.title, { lower: true, strict: true });
  const video = await Video.create(body);
  res.status(201).json({ success: true, data: video });
});

const updateVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) {
    res.status(404);
    throw new Error("Video not found");
  }
  if (req.body.title) req.body.slug = slugify(req.body.title, { lower: true, strict: true });
  Object.assign(video, req.body);
  await video.save();
  res.json({ success: true, data: video });
});

const deleteVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) {
    res.status(404);
    throw new Error("Video not found");
  }
  await video.deleteOne();
  res.json({ success: true, message: "Video deleted" });
});

module.exports = { getVideos, getVideoBySlug, createVideo, updateVideo, deleteVideo };
