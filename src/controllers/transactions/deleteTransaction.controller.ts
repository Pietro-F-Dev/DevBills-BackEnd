import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { deleteTransactionParams } from "../../schemas/transactions.schema";

export const deleteTransaction = async (
  request: FastifyRequest<{ Params: deleteTransactionParams }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  const { id } = request.params;

  if (!userId) {
    reply.status(401).send({
      status: "error",
      message: "Unauthorized",
    });
    return;
  }

  try {
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      reply.status(400).send({ error: "ID da transacao invalido" });
      return;
    }

    await prisma.transaction.delete({ where: { id } });

    reply.status(200).send({ message: "Transacao deletada" });
  } catch (_err) {
    request.log.error({ message: "Erro ao tentar deletar a transacao" });
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};
