import express from "express";
import cors from "cors";

import {
  getAllPembicara,
  createPembicara,
  getPembicaraById,
  updatePembicaraById,
  deletePembicaraById,
} from "../controllers/pembicaraController.js";

const router = express.Router();

// ======================================
// CORS CONFIG
// ======================================
router.use(
  cors({
    origin: [
      "http://localhost:5173",

      // GANTI DENGAN URL FRONTEND VERCEL KAMU
      "https://fe-uts.vercel.app/",
    ],

    methods: ["GET", "POST", "PUT", "DELETE"],

    credentials: true,
  })
);

// ======================================
// PEMBICARA ROUTES
// ======================================

// GET ALL PEMBICARA
router.get("/", getAllPembicara);

// CREATE PEMBICARA
router.post("/", createPembicara);

// GET PEMBICARA BY ID
router.get("/:id", getPembicaraById);

// UPDATE PEMBICARA
router.put("/:id", updatePembicaraById);

// DELETE PEMBICARA
router.delete("/:id", deletePembicaraById);

export default router;