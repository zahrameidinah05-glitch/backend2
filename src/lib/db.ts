import { PrismaClient } from "@prisma/client";

// Mencegah pembuatan instance PrismaClient baru setiap kali ada request (Hot Reloading)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Validasi Database URL
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  // Jika error di Vercel, kita akan tahu persis kalau ini masalah konfigurasi environment
  throw new Error(
    "DATABASE_URL tidak ditemukan di Environment Variables. " +
    "Pastikan sudah diset di Vercel Dashboard > Settings > Environment Variables."
  );
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "info", "warn", "error"],
    datasources: {
      db: {
        url: databaseUrl,
      },
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}