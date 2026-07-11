const express = require("express");
const {
  subscribe,
  unsubscribe,
  getSubscribers,
  exportSubscribers,
} = require("../controllers/newsletterController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/subscribe", subscribe);
router.post("/unsubscribe", unsubscribe);
router.get("/", protect, authorize("admin"), getSubscribers);
router.get("/export", protect, authorize("admin"), exportSubscribers);

module.exports = router;
