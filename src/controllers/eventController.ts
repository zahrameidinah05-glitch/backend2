import { Request, Response } from "express";
import {event} from "../types/event";
import { prisma } from "../lib/db";

export const getEvents = async (req: Request, res: Response) => {
  try {
    const events = await prisma.event.findMany();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data event", error });
  }
};

export const getEventById = async (req: Request, res: Response) => {
  const { id } = req.params;``
  try {
    const event = await prisma.event.findUnique({
      where: { id: Number(id) },
    });
    if (!event) {
      return res.status(404).json({ error: "Event tidak ditemukan" });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data event", error });
  }
};


export const createEvent = async (req: Request, res: Response) => {
  // Menyesuaikan dengan field di schema
  const { name, categoryId, dateEvent, description } = req.body;

  try {
    const newEvent = await prisma.event.create({
      // Cast to any to avoid TypeScript mismatch if the Prisma schema uses a different field name
      data: ({
        name,
        categoryId,
        dateEvent: new Date(dateEvent), // Pastikan format tanggal benar
        description
      } as any),
    });
    res.status(201).json(newEvent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Gagal membuat event", error });
  }
};

export const updateEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, categoryId, dateEvent, description } = req.body;

  try {
    const updatedEvent = await prisma.event.update({
      where: { id: Number(id) },
      data: ({
        name,
        categoryId,
        dateEvent: dateEvent ? new Date(dateEvent) : undefined,
        description
      } as any),
    });
    res.json(updatedEvent);
  } catch (error) {
    res.status(404).json({ error: "Event tidak ditemukan atau gagal diupdate", error });
  }
};

export const deleteEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.event.delete({
      where: { id: Number(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ error: "Event tidak ditemukan atau gagal dihapus", error });
  }
};