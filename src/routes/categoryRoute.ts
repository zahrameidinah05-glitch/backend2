import express from "express";
import cors from "cors";

import {
  getAllCategories,
  createCategory,
  getCategoryById,
  updateCategoryById,
  deleteCategoryById,
} from "../controllers/categoryController.js";

const router = express.Router();

// CORS
router.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://fe-uts.vercel.app/",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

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