import Backend from "../models/backend.model.js";
import mongoose from "mongoose";
import { asyncHandler } from "../middleware/asyncHandler.js";

// Create a new backend entry
export const createBackendEntry = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const newEntry = await Backend.create({
    title,
    description,
  });

  return res.status(201).json({
    success: true,
    message: "Backend entry created successfully",
    data: newEntry,
  });
});

// Get all backend entries
export const getAllBackendEntries = asyncHandler(async (req, res) => {
  const { search, sort, page = 1, limit = 10 } = req.query;

  let query = {};

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  let sortOption = {};

  if (sort === "asc") {
    sortOption.createdAt = 1;
  } else {
    sortOption.createdAt = -1;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const entries = await Backend.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit));

  const totalEntries = await Backend.countDocuments(query);

  return res.status(200).json({
    success: true,
    message: "Backend entries retrieved successfully",
    total: totalEntries,
    page: Number(page),
    data: entries,
  });
});

// Get backend entry by ID
export const getBackendEntryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  const entry = await Backend.findById(id);

  if (!entry) {
    return res.status(404).json({
      success: false,
      message: "Backend entry not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Backend entry retrieved successfully",
    data: entry,
  });
});

// Update backend entry
export const updateBackendEntryById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const updatedEntry = await Backend.findByIdAndUpdate(
    id,
    {
      title,
      description,
    },
    {
      new: true,
    }
  );

  if (!updatedEntry) {
    return res.status(404).json({
      success: false,
      message: "Backend entry not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Backend entry updated successfully",
    data: updatedEntry,
  });
});

// Toggle backend status
export const toggleBackend = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  const currentEntry = await Backend.findById(id);

  if (!currentEntry) {
    return res.status(404).json({
      success: false,
      message: "Backend entry not found",
    });
  }

  currentEntry.isCompleted = !currentEntry.isCompleted;

  await currentEntry.save();

  return res.status(200).json({
    success: true,
    message: "Backend status toggled successfully",
    data: currentEntry,
  });
});

// Delete backend entry
export const deleteBackendEntryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  const deletedEntry = await Backend.findByIdAndDelete(id);

  if (!deletedEntry) {
    return res.status(404).json({
      success: false,
      message: "Backend entry not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Backend entry deleted successfully",
    data: deletedEntry,
  });
});