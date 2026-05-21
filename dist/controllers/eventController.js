import { prisma } from "../lib/db.js";
// =========================================================================
// 1. Menampilkan semua data event (Membaca langsung dari Cloud Supabase)
// =========================================================================
export const getAllEvents = async (req, res) => {
    try {
        const events = await prisma.event.findMany({
            // Menggunakan include dengan penanganan opsional sesuai schema prisma kelompokmu
            include: {
                category: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        res.json(events);
    }
    catch (error) {
        // Jika eror karena include 'category' tidak sesuai dengan schema.prisma, 
        // jalankan fallback otomatis tanpa relasi agar frontend tetap tampil datanya
        try {
            const fallbackEvents = await prisma.event.findMany({
                orderBy: {
                    createdAt: "desc",
                },
            });
            return res.json(fallbackEvents);
        }
        catch (fallbackError) {
            res.status(500).json({
                message: "Gagal mengambil data dari database Supabase",
                error: fallbackError,
            });
        }
    }
};
// =========================================================================
// 2. Menyimpan data event baru ke Supabase
// =========================================================================
export const createEvent = async (req, res) => {
    try {
        const { name, categoryId, location, dateEvent, description } = req.body;
        // Validasi dasar agar server tidak crash jika ada field krusial yang kosong
        if (!name || !categoryId || !dateEvent) {
            return res.status(400).json({ message: "Field name, categoryId, dan dateEvent wajib diisi!" });
        }
        const newEvent = await prisma.event.create({
            data: {
                name,
                categoryId,
                location: location || "",
                dateEvent: new Date(dateEvent), // Mengonversi string input HTML date ke format DateTime database
                description: description || "",
            },
        });
        // Mengirimkan respon balik ke frontend jika data sukses tersimpan
        res.status(201).json(newEvent);
    }
    catch (error) {
        res.status(500).json({ message: "Gagal menyimpan data ke Supabase", error });
    }
};
// =========================================================================
// 3. Menampilkan single data event berdasarkan ID
// =========================================================================
export const getEventById = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await prisma.event.findUnique({
            where: { id },
            include: { category: true }
        });
        if (!event) {
            return res.status(404).json({ message: "Data event tidak ditemukan" });
        }
        res.json(event);
    }
    catch (error) {
        res.status(500).json({ message: "Gagal mengambil detail data", error });
    }
};
// =========================================================================
// 4. Mengupdate data event berdasarkan ID
// =========================================================================
export const updateEventById = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, categoryId, location, dateEvent, description } = req.body;
        const updatedEvent = await prisma.event.update({
            where: { id },
            data: {
                name,
                categoryId,
                location,
                dateEvent: dateEvent ? new Date(dateEvent) : undefined,
                description,
            },
        });
        res.json(updatedEvent);
    }
    catch (error) {
        res.status(500).json({ message: "Gagal memperbarui data", error });
    }
};
// =========================================================================
// 5. Menghapus data event berdasarkan ID dari Cloud Supabase
// =========================================================================
export const deleteEventById = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.event.delete({
            where: { id },
        });
        res.json({ message: "Data event berhasil dihapus dari Supabase" });
    }
    catch (error) {
        res.status(500).json({ message: "Gagal menghapus data", error });
    }
};
//# sourceMappingURL=eventController.js.map