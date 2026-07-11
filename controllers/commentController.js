const asyncHandler = require("express-async-handler");
const Comment = require("../models/Comment");

// @route GET /api/comments/:articleId  (only approved, public)
const getCommentsForArticle = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ article: req.params.articleId, status: "approved" }).sort({ createdAt: -1 });
  res.json({ success: true, data: comments });
});

// @route POST /api/comments  (goes to pending, awaits admin approval)
const createComment = asyncHandler(async (req, res) => {
  const { article, name, email, content } = req.body;
  if (!article || !name || !email || !content) {
    res.status(400);
    throw new Error("All fields are required");
  }
  const comment = await Comment.create({ article, name, email, content, status: "pending" });
  res.status(201).json({ success: true, data: comment, message: "Comment submitted and awaiting approval" });
});

// @route GET /api/comments/admin/all  (admin queue)
const getAllComments = asyncHandler(async (req, res) => {
  const { status = "pending" } = req.query;
  const comments = await Comment.find({ status }).populate("article", "title slug").sort({ createdAt: -1 });
  res.json({ success: true, data: comments });
});

const updateCommentStatus = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    res.status(404);
    throw new Error("Comment not found");
  }
  comment.status = req.body.status;
  await comment.save();
  res.json({ success: true, data: comment });
});

const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    res.status(404);
    throw new Error("Comment not found");
  }
  await comment.deleteOne();
  res.json({ success: true, message: "Comment deleted" });
});

module.exports = { getCommentsForArticle, createComment, getAllComments, updateCommentStatus, deleteComment };
