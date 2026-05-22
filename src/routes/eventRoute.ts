import express from "express";

import {
  getAllEvents,
  createEvent,
  getEventById,
  updateEventById,
  deleteEventById,
} from "../controllers/eventController.js";

const router = express.Router();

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