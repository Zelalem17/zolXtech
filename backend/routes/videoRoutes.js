const express = require("express");
const {
  getVideos,
  getVideoBySlug,
  createVideo,
  updateVideo,
  deleteVideo,
} = require("../controllers/videoController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getVideos);
router.get("/:slug", getVideoBySlug);
router.post("/", protect, authorize("admin", "editor"), createVideo);
router.put("/:id", protect, authorize("admin", "editor"), updateVideo);
router.delete("/:id", protect, authorize("admin"), deleteVideo);

module.exports = router;
