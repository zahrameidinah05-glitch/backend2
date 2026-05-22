import express from "express";

import {
  getAllCategories,
  createCategory,
  getCategoryById,
  updateCategoryById,
  deleteCategoryById,
} from "../controllers/categoryController.js";

const router = express.Router();

// ======================================
// CATEGORY ROUTES
// ======================================

// GET ALL CATEGORY
router.get("/", getAllCategories);

// CREATE CATEGORY
router.post("/", createCategory);

// GET CATEGORY BY ID
router.get("/:id", getCategoryById);

// UPDATE CATEGORY
router.put("/:id", updateCategoryById);

// DELETE CATEGORY
router.delete("/:id", deleteCategoryById);

export default router;