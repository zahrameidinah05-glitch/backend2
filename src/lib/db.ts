import { PrismaClient } from "@prisma/client";

// Mencegah pembuatan instance PrismaClient baru setiap kali ada request (Hot Reloading)
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// Kita tidak menggunakan "throw new Error" di sini agar fungsi tidak langsung crash saat boot
const prisma = globalForPrisma.prisma || new PrismaClient({
  log: ["error"],
});

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

// Log untuk memastikan aplikasi berusaha melakukan koneksi
prisma.$connect()
  .then(() => console.log("Prisma berhasil terkoneksi!"))
  .catch((e) => console.error("GAGAL KONEKSI PRISMA:", e));

export { prisma };