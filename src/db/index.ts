import * as PrismaPkg from '@prisma/client';
const { PrismaClient } = (PrismaPkg as any);

// 1. Create a new instance of the Prisma Client
const database = new PrismaClient();

// 2. Export it to use throughout your app
export default database;