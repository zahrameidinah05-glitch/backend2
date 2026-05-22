import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// CEK DATABASE URL
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL belum diisi di file .env");
}

// PRISMA CLIENT
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "info", "warn", "error"],
  });

// SIMPAN GLOBAL AGAR TIDAK RECONNECT TERUS
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}