import { Request, Response } from "express";
import { Pembicara } from "../types/pembicara";
import { prisma } from "../lib/db";

let pembicara: Pembicara[] = [];
// menampilkan data pembicara
export const getPembicara = async (req: Request, res: Response) => {
  const Pembicara = await prisma.pembicara.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(Pembicara);
};
// menyimpan data pembicara
export const createPembicara = async (req: Request, res: Response) => {
  const { name, role, image } = req.body;
  if (!name || !role || !image) {
    return res.status(400).json({ message: "nama, role, dan image harus diisi" });
  }
  const newPembicara = await prisma.pembicara.create({
    data: { name, role, image },
  });
  res.status(201).json(newPembicara);
};

// mengambil daata pembicara berdasarkan id
export const getPembicaraById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const pembicara = await prisma.pembicara.findUnique({ where: { id } });
  if (!pembicara) {
    return res.status(404).json({ message: "pembicara tidak ditemukan" });
  }
  res.json(pembicara);
};
// mengubah data pembicara berdasarkan id
export const updatePembicara = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, role } = req.body;
  if (!name || !role) {
    return res.status(400).json({ message: "nama dan role harus diisi" });
  }
  const pembicara = await prisma.pembicara.findUnique({ where: { id } });
  if (!pembicara) {
    return res.status(404).json({ message: "pembicara tidak ditemukan" });
  }
  const updated = await prisma.pembicara.update({
    where: { id },
    data: { name, role },
  });
  res.json(updated);
};
// menghapus data pembicara berdasarkan id
export const deletePembicara = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const pembicara = await prisma.pembicara.findUnique({ where: { id } });
  if (!pembicara) {
    return res.status(404).json({ message: "pembicara tidak ditemukan" });
  }
  await prisma.pembicara.delete({ where: { id } });
  res.json({ message: "pembicara berhasil dihapus" });
};
