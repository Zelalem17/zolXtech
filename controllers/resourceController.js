const asyncHandler = require("express-async-handler");
const Resource = require("../models/Resource");

const getResources = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const query = category ? { category } : {};
  const resources = await Resource.find(query).populate("category", "name slug").sort({ createdAt: -1 });
  res.json({ success: true, data: resources });
});

const createResource = asyncHandler(async (req, res) => {
  const resource = await Resource.create(req.body);
  res.status(201).json({ success: true, data: resource });
});

const trackDownload = asyncHandler(async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) {
    res.status(404);
    throw new Error("Resource not found");
  }
  resource.downloads += 1;
  await resource.save();
  res.json({ success: true, data: { fileUrl: resource.fileUrl } });
});

const deleteResource = asyncHandler(async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) {
    res.status(404);
    throw new Error("Resource not found");
  }
  await resource.deleteOne();
  res.json({ success: true, message: "Resource deleted" });
});

module.exports = { getResources, createResource, trackDownload, deleteResource };
