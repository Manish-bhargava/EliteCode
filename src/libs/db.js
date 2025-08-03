import { PrismaClient } from '../generated/prisma/index.js'; // note the .js extension in ES modules

const globalForPrisma = globalThis;

export const db=globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}

const prisma = globalForPrisma.prisma;

export { prisma };
