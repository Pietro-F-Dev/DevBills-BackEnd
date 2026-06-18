import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const prismaConnect = async () => {
  try {
    await prisma.$connect();
    console.log("Conectado ao Banco de dados🚀");
  } catch (error) {
    console.error("🛑Erro ao conectar:", error);
  }
};
export default prisma;
