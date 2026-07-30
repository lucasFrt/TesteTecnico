import { PrismaMssql } from "@prisma/adapter-mssql";
import { PrismaClient } from "../generated/prisma/client";
import dotenv from "dotenv";

dotenv.config();

const sqlConfig = {
  server: "localhost",
  options: {
    encrypt: false,
    trustServerCertificate: true,
    port: 1433,
  },
  database: process.env.DB_NAME || "tecnicoteste",
  authentication: {
    type: "default" as const,
    options: {
      userName: process.env.DB_USER || "sa",
      password: process.env.DB_PASSWORD || "",
    },
  },
};

const adapter = new PrismaMssql(sqlConfig);
const prisma = new PrismaClient({ adapter });

export default prisma;
