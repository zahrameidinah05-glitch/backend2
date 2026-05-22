import { PrismaClient } from "@prisma/client";

// Mencegah pembuatan instance PrismaClient baru setiap kali ada request (Hot Reloading)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const databaseUrl = process.env.DATABASE_URL || "postgresql://postgres.cxooperjhcgmegjhfflt:supabase2405@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres";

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

  prisma.$connect()
  .then(() => console.log("Prisma berhasil terkoneksi!"))
  .catch((e) => console.error("GAGAL KONEKSI PRISMA:", e));

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}