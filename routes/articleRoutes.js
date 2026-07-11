const express = require("express");
const {
  getArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle,
} = require("../controllers/articleController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getArticles);
router.get("/:slug", getArticleBySlug);
router.post("/", protect, authorize("admin", "editor"), createArticle);
router.put("/:id", protect, authorize("admin", "editor"), updateArticle);
router.delete("/:id", protect, authorize("admin"), deleteArticle);

module.exports = router;
