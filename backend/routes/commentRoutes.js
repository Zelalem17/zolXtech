const express = require("express");
const {
  getCommentsForArticle,
  createComment,
  getAllComments,
  updateCommentStatus,
  deleteComment,
} = require("../controllers/commentController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/admin/all", protect, authorize("admin", "editor"), getAllComments);
router.get("/:articleId", getCommentsForArticle);
router.post("/", createComment);
router.put("/:id", protect, authorize("admin", "editor"), updateCommentStatus);
router.delete("/:id", protect, authorize("admin"), deleteComment);

module.exports = router;
