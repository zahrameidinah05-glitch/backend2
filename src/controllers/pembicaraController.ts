import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// ======================================================
// 1. GET ALL PEMBICARA
// ======================================================
export const getAllPembicara = async (
  req: Request,
  res: Response
) => {
  try {
    const speakers = await prisma.pembicara.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json(speakers);
  } catch (error) {
    console.error("GET ALL PEMBICARA ERROR:", error);

    return res.status(500).json({
      message: "Gagal mengambil data pembicara",
      error: String(error),
    });
  }
};

// ======================================================
// 2. CREATE PEMBICARA
// ======================================================
export const createPembicara = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, role, job, image } = req.body;

    const finalName = String(name || "").trim();
    const finalRole = String(role || job || "").trim();

    const finalImage =
      image ||
      "https://placehold.co/300x300/png";

    // VALIDASI
    if (!finalName || !finalRole) {
      return res.status(400).json({
        message: "Nama dan role wajib diisi",
      });
    }

    // CREATE DATA
    const newSpeaker = await prisma.pembicara.create({
      data: {
        name: finalName,
        role: finalRole,
        image: finalImage,
      },
    });

    return res.status(201).json({
      message: "Pembicara berhasil dibuat",
      data: newSpeaker,
    });
  } catch (error) {
    console.error("CREATE PEMBICARA ERROR:", error);

    return res.status(500).json({
      message: "Gagal membuat pembicara",
      error: String(error),
    });
  }
};

// ======================================================
// 3. GET PEMBICARA BY ID
// ======================================================
export const getPembicaraById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    // VALIDASI ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID harus berupa angka",
      });
    }

    // CARI DATA
    const speaker = await prisma.pembicara.findUnique({
      where: {
        id,
      },
    });

    // JIKA TIDAK ADA
    if (!speaker) {
      return res.status(404).json({
        message: "Pembicara tidak ditemukan",
      });
    }

    return res.status(200).json(speaker);
  } catch (error) {
    console.error("GET PEMBICARA BY ID ERROR:", error);

    return res.status(500).json({
      message: "Gagal mengambil detail pembicara",
      error: String(error),
    });
  }
};

// ======================================================
// 4. UPDATE PEMBICARA
// ======================================================
export const updatePembicaraById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const { name, role, job, image } = req.body;

    // VALIDASI ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID harus berupa angka",
      });
    }

    // CEK DATA ADA ATAU TIDAK
    const checkSpeaker =
      await prisma.pembicara.findUnique({
        where: {
          id,
        },
      });

    if (!checkSpeaker) {
      return res.status(404).json({
        message: "Pembicara tidak ditemukan",
      });
    }

    // UPDATE DATA
    const updatedSpeaker =
      await prisma.pembicara.update({
        where: {
          id,
        },
        data: {
          name:
            name !== undefined
              ? String(name)
              : checkSpeaker.name,

          role:
            role !== undefined || job !== undefined
              ? String(role || job)
              : checkSpeaker.role,

          image:
            image !== undefined
              ? String(image)
              : checkSpeaker.image,
        },
      });

    return res.status(200).json({
      message: "Pembicara berhasil diupdate",
      data: updatedSpeaker,
    });
  } catch (error) {
    console.error("UPDATE PEMBICARA ERROR:", error);

    return res.status(500).json({
      message: "Gagal update pembicara",
      error: String(error),
    });
  }
};

// ======================================================
// 5. DELETE PEMBICARA
// ======================================================
export const deletePembicaraById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    // VALIDASI ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID harus berupa angka",
      });
    }

    // CEK DATA
    const checkSpeaker =
      await prisma.pembicara.findUnique({
        where: {
          id,
        },
      });

    if (!checkSpeaker) {
      return res.status(404).json({
        message: "Pembicara tidak ditemukan",
      });
    }

    // DELETE
    await prisma.pembicara.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      message: "Pembicara berhasil dihapus",
    });
  } catch (error) {
    console.error("DELETE PEMBICARA ERROR:", error);

    return res.status(500).json({
      message: "Gagal menghapus pembicara",
      error: String(error),
    });
  }
};