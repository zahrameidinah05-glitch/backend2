import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// 1. GET ALL CATEGORY
export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const data = await prisma.category.findMany();

    return res.status(200).json(data);
  } catch (error) {
    console.error("Error GET ALL CATEGORY:", error);

    return res.status(500).json({
      message: "Gagal mengambil data kategori",
      error: String(error),
    });
  }
};

// 2. CREATE CATEGORY
export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Nama kategori harus diisi",
      });
    }

    const newCategory = await prisma.category.create({
      data: {
        name,
      },
    });

    return res.status(201).json({
      message: "Kategori berhasil dibuat",
      data: newCategory,
    });
  } catch (error) {
    console.error("Error CREATE CATEGORY:", error);

    return res.status(500).json({
      message: "Gagal membuat kategori",
      error: String(error),
    });
  }
};

// 3. GET CATEGORY BY ID
export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      return res.status(404).json({
        message: "Kategori tidak ditemukan",
      });
    }

    return res.status(200).json(category);
  } catch (error) {
    console.error("Error GET CATEGORY BY ID:", error);

    return res.status(500).json({
      message: "Gagal mengambil kategori",
      error: String(error),
    });
  }
};

// 4. UPDATE CATEGORY
export const updateCategoryById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: { name },
    });

    return res.status(200).json({
      message: "Kategori berhasil diupdate",
      data: updatedCategory,
    });
  } catch (error) {
    console.error("Error UPDATE CATEGORY:", error);

    return res.status(500).json({
      message: "Gagal update kategori",
      error: String(error),
    });
  }
};

// 5. DELETE CATEGORY
export const deleteCategoryById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    await prisma.category.delete({
      where: { id },
    });

    return res.status(200).json({
      message: "Kategori berhasil dihapus",
    });
  } catch (error) {
    console.error("Error DELETE CATEGORY:", error);

    return res.status(500).json({
      message: "Gagal menghapus kategori",
      error: String(error),
    });
  }
};