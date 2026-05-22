import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// 1. GET ALL EVENTS
export const getAllEvents = async (req: Request, res: Response) => {
  try {
    const data = await prisma.event.findMany({
      include: {
        category: true,
      },
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error("GET ALL EVENTS ERROR:", error);

    return res.status(500).json({
      message: "Gagal mengambil data event",
      error: String(error),
    });
  }
};

// 2. CREATE EVENT
export const createEvent = async (req: Request, res: Response) => {
  try {
    const {
      name,
      categoryId,
      location,
      dateEvent,
      description,
    } = req.body;

    // VALIDASI
    if (
      !name ||
      !categoryId ||
      !location ||
      !dateEvent ||
      !description
    ) {
      return res.status(400).json({
        message: "Semua field wajib diisi",
      });
    }

    // CEK CATEGORY ADA ATAU TIDAK
    const category = await prisma.category.findUnique({
      where: {
        id: Number(categoryId),
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Kategori tidak ditemukan",
      });
    }

    // CREATE EVENT
    const newEvent = await prisma.event.create({
      data: {
        name: String(name),
        categoryId: Number(categoryId),
        location: String(location),
        description: String(description),
        dateEvent: new Date(dateEvent),
      },
      include: {
        category: true,
      },
    });

    return res.status(201).json({
      message: "Event berhasil dibuat",
      data: newEvent,
    });
  } catch (error) {
    console.error("CREATE EVENT ERROR:", error);

    return res.status(500).json({
      message: "Gagal membuat event",
      error: String(error),
    });
  }
};

// 3. GET EVENT BY ID
export const getEventById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const event = await prisma.event.findUnique({
      where: {
        id,
      },
      include: {
        category: true,
      },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event tidak ditemukan",
      });
    }

    return res.status(200).json(event);
  } catch (error) {
    console.error("GET EVENT BY ID ERROR:", error);

    return res.status(500).json({
      message: "Gagal mengambil detail event",
      error: String(error),
    });
  }
};

// 4. UPDATE EVENT
export const updateEventById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const {
      name,
      categoryId,
      location,
      dateEvent,
      description,
    } = req.body;

    // CEK EVENT
    const checkEvent = await prisma.event.findUnique({
      where: { id },
    });

    if (!checkEvent) {
      return res.status(404).json({
        message: "Event tidak ditemukan",
      });
    }

    // UPDATE DATA
    const updatedEvent = await prisma.event.update({
      where: {
        id,
      },
      data: {
        name:
          name !== undefined
            ? String(name)
            : checkEvent.name,

        categoryId:
          categoryId !== undefined
            ? Number(categoryId)
            : checkEvent.categoryId,

        location:
          location !== undefined
            ? String(location)
            : checkEvent.location,

        description:
          description !== undefined
            ? String(description)
            : checkEvent.description,

        dateEvent:
          dateEvent !== undefined
            ? new Date(dateEvent)
            : checkEvent.dateEvent,
      },
      include: {
        category: true,
      },
    });

    return res.status(200).json({
      message: "Event berhasil diupdate",
      data: updatedEvent,
    });
  } catch (error) {
    console.error("UPDATE EVENT ERROR:", error);

    return res.status(500).json({
      message: "Gagal update event",
      error: String(error),
    });
  }
};

// 5. DELETE EVENT
export const deleteEventById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    // CEK EVENT
    const checkEvent = await prisma.event.findUnique({
      where: { id },
    });

    if (!checkEvent) {
      return res.status(404).json({
        message: "Event tidak ditemukan",
      });
    }

    // DELETE
    await prisma.event.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      message: "Event berhasil dihapus",
    });
  } catch (error) {
    console.error("DELETE EVENT ERROR:", error);

    return res.status(500).json({
      message: "Gagal menghapus event",
      error: String(error),
    });
  }
};