import { PrismaClient } from "../../generated/prisma/index.js";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg(
    {connectionString},
    {"schema":"app"}
);

const prisma = new PrismaClient({adapter});

async function connectDB() {
    await prisma.$connect();
}

async function disconnectDB() {
    await prisma.$disconnect();
}

export {prisma, connectDB, disconnectDB}