import express from "express";
import cors from "cors";

import {
  getAllEvents,
  createEvent,
  getEventById,
  updateEventById,
  deleteEventById,
} from "../controllers/eventController.js";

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
// EVENT ROUTES
// ======================================

// GET ALL EVENTS
router.get("/", getAllEvents);

// CREATE EVENT
router.post("/", createEvent);

// GET EVENT BY ID
router.get("/:id", getEventById);

// UPDATE EVENT
router.put("/:id", updateEventById);

// DELETE EVENT
router.delete("/:id", deleteEventById);

export default router;