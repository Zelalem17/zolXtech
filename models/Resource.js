const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    fileUrl: { type: String, required: true },
    fileType: { type: String, enum: ["pdf", "pptx", "docx", "zip", "other"], default: "pdf" },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    downloads: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
