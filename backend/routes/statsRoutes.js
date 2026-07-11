const express = require("express");
const { getPublicStats, getAdminStats } = require("../controllers/statsController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getPublicStats);
router.get("/admin", protect, authorize("admin"), getAdminStats);

module.exports = router;
