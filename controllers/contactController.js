const asyncHandler = require("express-async-handler");
const ContactMessage = require("../models/ContactMessage");

const sendMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Name, email and message are required");
  }
  const contactMessage = await ContactMessage.create({ name, email, subject, message });
  res.status(201).json({ success: true, data: contactMessage, message: "Message sent successfully" });
});

const getMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json({ success: true, data: messages });
});

const updateMessageStatus = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }
  message.status = req.body.status;
  await message.save();
  res.json({ success: true, data: message });
});

module.exports = { sendMessage, getMessages, updateMessageStatus };
