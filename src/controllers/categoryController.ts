import { type Request, type Response } from "express";
import { prisma } from "../lib/db.js"; // Memanfaatkan prisma database client asli

// =========================================================================
// 1. Menampilkan semua category langsung dari Cloud Supabase
// =========================================================================
export const getAllCategories = async (req: Request, res: Response) => {
    try {
        // Mengambil semua data dari tabel category di Supabase
        const categories = await prisma.categoryEvent.findMany({
            orderBy: { id: "asc" } // Diurutkan berdasarkan id terkecil
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data dari Supabase", error });
    }
};

// =========================================================================
// 2. Menyimpan data category baru ke Cloud Supabase
// =========================================================================
export const createCategory = async (req: Request, res: Response) => {
    try {
        // DISESUAIKAN: Menggunakan 'name' agar sinkron dengan input Frontend
        const { name } = req.body;  
        
        if (!name) {
            return res.status(400).json({ message: "Nama kategori (name) harus diisi" });
        }
        
        // Memasukkan baris data baru ke tabel database Supabase
        const newCategory = await prisma.categoryEvent.create({
            data: {
                name: name
            }
        });
        
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan saat membuat category di database", error });   
    }
};  

// =========================================================================
// 3. Menampilkan data category berdasarkan ID murni database
// =========================================================================
export const getCategoryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        
        const category = await prisma.categoryEvent.findUnique({
            where: { id: id }
        }); 
        
        if (!category) {
            return res.status(404).json({ message: "Category tidak ditemukan di database" });
        }   
        res.json(category);
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan saat mengambil data", error });
    }
};

// =========================================================================
// 4. Mengupdate data category berdasarkan ID murni database
// =========================================================================
export const updateCategoryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name } = req.body; // Menggunakan 'name' konsisten
        
        if (!name) {
            return res.status(400).json({ message: "Nama kategori harus diisi" });
        }
        
        const updatedCategory = await prisma.categoryEvent.update({
            where: { id: id },
            data: { name: name }
        });
        
        res.json(updatedCategory);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengupdate data ke Supabase", error });
    }
};

// =========================================================================
// 5. Menghapus data category dari Cloud Supabase
// =========================================================================
export const deleteCategoryById = async (req: Request, res: Response) => {  
    try {
        const { id } = req.params;
        
        await prisma.categoryEvent.delete({
            where: { id: id }
        });
        
        res.json({ message: "Category berhasil dihapus dari Supabase" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus data dari Supabase", error });
    }   
};