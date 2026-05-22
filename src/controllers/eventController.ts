import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// 1. AMBIL SEMUA DATA
export const getAllEvents = async (req: Request, res: Response) => {
  try {
    const data = await prisma.event.findMany();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: "Gagal ambil data", error: String(error) });
  }
};

// 2. BUAT EVENT BARU (FINAL)
export const createEvent = async (req: Request, res: Response) => {
  try {
    const { name, categoryId, location, dateEvent, description } = req.body;

    // Pastikan data tidak undefined sebelum masuk Prisma
    const newEvent = await prisma.event.create({
      data: {
        name: String(name),
        location: String(location),
        description: String(description),
        dateEvent: new Date(dateEvent),
        categoryId: String(categoryId),
      },
    });

    // Kirim response 201 dengan data yang baru dibuat agar frontend tidak bingung
    return res.status(201).json({ message: "Berhasil", data: newEvent });
  } catch (error) {
    console.error("DEBUG ERROR BACKEND:", error);
    return res.status(500).json({ message: "Gagal", error: String(error) });
  }
};

// 3. DETAIL BY ID
export const getEventById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id));
    const event = await prisma.event.findUnique({
      where: { id: id },
    });
    if (!event) return res.status(404).json({ message: "Tidak ditemukan" });
    return res.status(200).json(event);
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
};

// 4. UPDATE EVENT
export const updateEventById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id));
    const { name, categoryId, location, dateEvent, description } = req.body;

    const updateData: {
      name?: string;
      location?: string;
      description?: string;
      dateEvent?: Date;
      categoryId?: string;
    } = {};

    if (name !== undefined) updateData.name = String(name);
    if (location !== undefined) updateData.location = String(location);
    if (description !== undefined) updateData.description = String(description);
    if (dateEvent !== undefined) updateData.dateEvent = new Date(dateEvent);
    if (categoryId !== undefined) updateData.categoryId = String(categoryId);

    const updatedEvent = await prisma.event.update({
      where: { id: id },
      data: updateData,
    });
    return res.status(200).json({ message: "Berhasil update", data: updatedEvent });
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
};

// 5. HAPUS EVENT
export const deleteEventById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id));
    await prisma.event.delete({ where: { id: id } });
    return res.status(200).json({ message: "Berhasil hapus" });
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
};