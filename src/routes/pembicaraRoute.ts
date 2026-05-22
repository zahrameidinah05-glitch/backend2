import express from "express";

import {
  getAllPembicara,
  createPembicara,
  getPembicaraById,
  updatePembicaraById,
  deletePembicaraById,
} from "../controllers/pembicaraController.js";

const router = express.Router();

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