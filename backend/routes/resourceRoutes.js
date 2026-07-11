const express = require("express");
const { getResources, createResource, trackDownload, deleteResource } = require("../controllers/resourceController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getResources);
router.post("/", protect, authorize("admin", "editor"), createResource);
router.post("/:id/download", trackDownload);
router.delete("/:id", protect, authorize("admin"), deleteResource);

module.exports = router;
