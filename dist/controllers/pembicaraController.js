import { prisma } from "../lib/db.js"; // Sambungkan dengan koneksi Prisma database
// =========================================================================
// 1. Menampilkan semua pembicara langsung dari Cloud Supabase
// =========================================================================
export const getAllPembicara = async (req, res) => {
    try {
        const speakers = await prisma.speaker.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });
        res.json(speakers);
    }
    catch (error) {
        res.status(500).json({ message: "Gagal mengambil data pembicara", error });
    }
};
// =========================================================================
// 2. Menyimpan data pembicara baru ke Cloud Supabase
// =========================================================================
export const createPembicara = async (req, res) => {
    try {
        // DISESUAIKAN: Menggunakan 'name' dan 'job' agar sinkron dengan input Frontend React
        const { name, job } = req.body;
        // Validasi: pastikan field utama terisi
        if (!name || !job) {
            return res.status(400).json({
                message: "Nama (name) dan Pekerjaan (job) pembicara harus diisi"
            });
        }
        // Memasukkan baris data baru ke tabel speaker di Supabase
        const newSpeaker = await prisma.speaker.create({
            data: {
                name,
                job,
            },
        });
        // Kirim response sukses balik ke frontend
        res.status(201).json(newSpeaker);
    }
    catch (error) {
        res.status(500).json({
            message: "Terjadi kesalahan saat membuat data pembicara di database",
            error
        });
    }
};
// =========================================================================
// 3. Menampilkan data pembicara berdasarkan ID murni database
// =========================================================================
export const getPembicaraById = async (req, res) => {
    try {
        const { id } = req.params;
        const speaker = await prisma.speaker.findUnique({
            where: { id },
        });
        if (!speaker) {
            return res.status(404).json({ message: "Pembicara tidak ditemukan di database" });
        }
        res.json(speaker);
    }
    catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan saat mengambil data pembicara", error });
    }
};
// =========================================================================
// 4. Mengupdate data pembicara berdasarkan ID murni database
// =========================================================================
export const updatePembicaraById = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, job } = req.body;
        const updatedSpeaker = await prisma.speaker.update({
            where: { id },
            data: {
                name: name !== undefined ? name : undefined,
                job: job !== undefined ? job : undefined,
            },
        });
        res.json(updatedSpeaker);
    }
    catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan saat mengupdate data pembicara", error });
    }
};
// =========================================================================
// 5. Menghapus data pembicara dari Cloud Supabase
// =========================================================================
export const deletePembicaraById = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.speaker.delete({
            where: { id },
        });
        res.json({ message: "Pembicara berhasil dihapus dari Supabase" });
    }
    catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan saat menghapus data pembicara", error });
    }
};
//# sourceMappingURL=pembicaraController.js.map