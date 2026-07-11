// Run with: npm run seed
// Creates the admin user (from .env) plus a handful of sample categories,
// articles, and videos so the frontend has real data to render against.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Category = require("../models/Category");
const Article = require("../models/Article");
const Video = require("../models/Video");

const run = async () => {
  await connectDB();

  // 1. Admin user
  let admin = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!admin) {
    admin = await User.create({
      name: process.env.ADMIN_NAME || "Admin",
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    });
    console.log(`Admin created: ${admin.email}`);
  } else {
    console.log("Admin already exists, skipping.");
  }

  // 2. Categories
  const categoryDefs = [
    { name: "Artificial Intelligence", slug: "artificial-intelligence", type: "article" },
    { name: "Web Development", slug: "web-development", type: "article" },
    { name: "Cybersecurity", slug: "cybersecurity", type: "article" },
    { name: "Career Advice", slug: "career-advice", type: "article" },
    { name: "Research Methodology", slug: "research-methodology", type: "research" },
    { name: "Thesis Writing", slug: "thesis-writing", type: "research" },
    { name: "JavaScript", slug: "javascript", type: "tutorial" },
    { name: "Python", slug: "python", type: "tutorial" },
    { name: "Tech News", slug: "tech-news", type: "video" },
  ];

  const categories = {};
  for (const def of categoryDefs) {
    let cat = await Category.findOne({ slug: def.slug });
    if (!cat) cat = await Category.create(def);
    categories[def.slug] = cat;
  }
  console.log(`Categories ready: ${categoryDefs.length}`);

  // 3. Sample articles (one per section so every page has content)
  const articleDefs = [
    {
      title: "5 AI Tools Every Developer Should Know in 2026",
      slug: "5-ai-tools-every-developer-should-know-2026",
      excerpt: "A practical rundown of AI-assisted tools that are actually worth your time this year.",
      content: "Full article content goes here. Replace with real Markdown/HTML from the admin editor.",
      section: "article",
      categories: [categories["artificial-intelligence"]._id],
      tags: ["ai", "tools", "productivity"],
      readingTime: 6,
      status: "published",
      publishedAt: new Date(),
    },
    {
      title: "How to Actually Stick to a Study Schedule",
      slug: "how-to-actually-stick-to-a-study-schedule",
      excerpt: "The scheduling method that survives contact with real life, not just the first week.",
      content: "Full article content goes here.",
      section: "productivity",
      categories: [categories["career-advice"]._id],
      tags: ["productivity", "study", "focus"],
      readingTime: 5,
      status: "published",
      publishedAt: new Date(),
    },
    {
      title: "Writing a Literature Review That Doesn't Fall Apart Under Review",
      slug: "writing-a-literature-review-that-holds-up",
      excerpt: "A structural approach to literature reviews, with a downloadable outline template.",
      content: "Full article content goes here.",
      section: "research",
      categories: [categories["research-methodology"]._id, categories["thesis-writing"]._id],
      tags: ["research", "academic-writing"],
      readingTime: 9,
      status: "published",
      citationStyle: "APA",
      references: ["Author, A. (2024). Example Reference. Journal of Examples, 1(1), 1-10."],
      publishedAt: new Date(),
    },
    {
      title: "React Server Components, Explained Without the Hype",
      slug: "react-server-components-explained",
      excerpt: "What actually changes for you as a developer when you adopt RSC.",
      content: "Full article content goes here.",
      section: "tutorial",
      categories: [categories["javascript"]._id, categories["web-development"]._id],
      tags: ["react", "nextjs", "javascript"],
      readingTime: 8,
      status: "published",
      publishedAt: new Date(),
    },
  ];

  for (const def of articleDefs) {
    const exists = await Article.findOne({ slug: def.slug });
    if (!exists) await Article.create({ ...def, author: admin._id });
  }
  console.log(`Articles ready: ${articleDefs.length}`);

  // 4. Sample videos
  const videoDefs = [
    {
      title: "I Tried Every AI Coding Assistant So You Don't Have To",
      slug: "ai-coding-assistant-comparison",
      youtubeId: "dQw4w9WgXcQ",
      description: "A hands-on comparison of the leading AI coding assistants in 2026.",
      categories: [categories["artificial-intelligence"]._id, categories["tech-news"]._id],
      isFeatured: true,
      publishedAt: new Date(),
    },
    {
      title: "Building a Full-Stack App in One Weekend",
      slug: "full-stack-app-one-weekend",
      youtubeId: "dQw4w9WgXcQ",
      description: "From empty folder to deployed app, step by step.",
      categories: [categories["web-development"]._id],
      isFeatured: false,
      publishedAt: new Date(),
    },
  ];

  for (const def of videoDefs) {
    const exists = await Video.findOne({ slug: def.slug });
    if (!exists) await Video.create(def);
  }
  console.log(`Videos ready: ${videoDefs.length}`);

  console.log("Seed complete.");
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
