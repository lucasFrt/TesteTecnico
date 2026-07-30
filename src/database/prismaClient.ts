import { PrismaMssql } from "@prisma/adapter-mssql";
import { PrismaClient } from "../generated/prisma/client";
import dotenv from "dotenv";

dotenv.config();

const sqlConfig: any = {
  server: process.env.DB_HOST || "localhost",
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

// se tiver instancia nomeada (tipo SQLEXPRESS), usa ela em vez da porta
if (process.env.DB_INSTANCE) {
  sqlConfig.options.instanceName = process.env.DB_INSTANCE;
  delete sqlConfig.options.port;
}

const adapter = new PrismaMssql(sqlConfig);
const prisma = new PrismaClient({ adapter });

export default prisma;
