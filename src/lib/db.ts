import { PrismaClient } from "@prisma/client";

// Membuat instance PrismaClient
const prisma = new PrismaClient({
  log: ["error"],
});

// Koneksi ke database
prisma.$connect()
  .then(() => console.log("Prisma berhasil terkoneksi!"))
  .catch((e) => console.error("GAGAL KONEKSI PRISMA:", e));

export { prisma };