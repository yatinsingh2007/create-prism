/**
 * Prisma Client Singleton.
 * We instantiate PrismaClient once and export it to prevent exhausting database
 * connections during hot reloads or in multiple controller files.
 */

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
