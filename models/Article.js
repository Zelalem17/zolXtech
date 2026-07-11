const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    heroImage: { type: String, default: "" },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    section: {
      type: String,
      enum: ["article", "productivity", "research", "tutorial"],
      default: "article",
    },
    categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category" }],
    tags: [{ type: String }],
    readingTime: { type: Number, default: 5 },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    seo: {
      metaTitle: String,
      metaDescription: String,
      ogImage: String,
    },
    // Research-specific optional fields
    downloadableFiles: [{ name: String, url: String }],
    references: [{ type: String }],
    citationStyle: { type: String, enum: ["APA", "IEEE", "MLA", "N/A"], default: "N/A" },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

articleSchema.index({ title: "text", excerpt: "text", content: "text", tags: "text" });

module.exports = mongoose.model("Article", articleSchema);
