// src/lib/prisma.ts
// Exports a singleton PrismaClient instance.
//
// Next.js hot-reloads modules in development, which would create a new
// PrismaClient on every reload and exhaust your database connection pool.
// Storing the instance on `globalThis` prevents that — in production the
// module is only loaded once anyway, so the singleton is a no-op there.

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Log queries in development to make it easier to debug slow SQL
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
