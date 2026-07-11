const express = require("express");
const { sendMessage, getMessages, updateMessageStatus } = require("../controllers/contactController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/", sendMessage);
router.get("/", protect, authorize("admin"), getMessages);
router.put("/:id", protect, authorize("admin"), updateMessageStatus);

module.exports = router;
