import express from "express";
import cors from "cors";


import {
    getAllCategories,
    createCategory,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById
} from "../controllers/categoryController.js";


const router = express.Router();

router.use(
    cors({
        origin: ["https://be-lctq.vercel.app", "http://localhost:5173"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

router.get("/", getAllCategories); // 1. menampilkan semua category
router.post("/", createCategory); // 2. menyimpan data category baru
router.get("/:id", getCategoryById); // 3. menampilkan data category berdasarkan id
router.put("/:id", updateCategoryById); // 4. mengupdate data category berdasarkan id
router.delete("/:id", deleteCategoryById); // 5. menghapus data category berdasarkan id

export default router;