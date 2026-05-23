import { PrismaClient } from "@prisma/client";

// Inisialisasi Prisma Client
const prismaClient = new PrismaClient({
  log: ["error"],
});

// Koneksi ke database
prismaClient.$connect()
  .then(() => console.log("Prisma berhasil terkoneksi!"))
  .catch((e: any) => console.error("GAGAL KONEKSI PRISMA:", e));

// Gunakan export const agar terbaca dengan jelas oleh file lain
export const prisma = prismaClient;