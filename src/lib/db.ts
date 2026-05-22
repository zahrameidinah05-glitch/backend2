// Ubah bagian import di paling atas:
import { PrismaClient } from "@prisma/client"; 

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "info", "warn", "error"], // Aku tambahkan log supaya kamu bisa baca error di terminal
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;