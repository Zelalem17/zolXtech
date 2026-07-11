const asyncHandler = require("express-async-handler");
const Subscriber = require("../models/Subscriber");

const subscribe = asyncHandler(async (req, res) => {
  const { email, source } = req.body;
  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }

  const existing = await Subscriber.findOne({ email });
  if (existing) {
    if (!existing.isActive) {
      existing.isActive = true;
      await existing.save();
    }
    return res.json({ success: true, message: "You're already subscribed!" });
  }

  await Subscriber.create({ email, source });
  res.status(201).json({ success: true, message: "Subscribed successfully" });
});

const unsubscribe = asyncHandler(async (req, res) => {
  const subscriber = await Subscriber.findOne({ email: req.body.email });
  if (!subscriber) {
    res.status(404);
    throw new Error("Subscriber not found");
  }
  subscriber.isActive = false;
  await subscriber.save();
  res.json({ success: true, message: "Unsubscribed successfully" });
});

// Admin: list + CSV export
const getSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Subscriber.find({ isActive: true }).sort({ createdAt: -1 });
  res.json({ success: true, data: subscribers, count: subscribers.length });
});

const exportSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Subscriber.find({ isActive: true }).sort({ createdAt: -1 });
  const rows = ["email,subscribedAt", ...subscribers.map((s) => `${s.email},${s.createdAt.toISOString()}`)];
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=subscribers.csv");
  res.send(rows.join("\n"));
});

module.exports = { subscribe, unsubscribe, getSubscribers, exportSubscribers };
