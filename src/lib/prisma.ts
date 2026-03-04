import { PrismaClient } from '../generated/prisma';

// Create a single PrismaClient instance for the whole app.
// In development with hot-reloads, guard against creating multiple instances.
declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: PrismaClient | undefined;
}

export const prisma: PrismaClient = global.__prismaClient ?? new PrismaClient();

if (process.env.NODE_ENV === 'development') {
  global.__prismaClient = prisma;
}

export default prisma;
