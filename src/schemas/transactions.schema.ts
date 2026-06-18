import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import z from "zod";

const IsValidObjectId = (id: string): boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição é obrigatória"),
  amount: z.number().positive("Valor deve ser positivo"),
  date: z.coerce.date({
    error: () => ({ message: "Data Invalida" }),
  }),
  categoryId: z.string().refine(IsValidObjectId, {
    message: "Categoria inválida",
  }),
  type: z.enum([TransactionType.expense, TransactionType.income], {
    message: "Tipo deve ser 'expense' ou 'income'",
  }),
});

export const getTransactionsSchema = z.object({
  month: z.string().optional(),
  year: z.string().optional(),
  type: z
    .enum([TransactionType.expense, TransactionType.income], {
      message: "Tipo deve ser 'expense' ou 'income'",
    })
    .optional(),
  categoryId: z
    .string()
    .refine(IsValidObjectId, {
      message: "Categoria inválida",
    })
    .optional(),
});

export const getTransactionsSummarySchema = z.object({
  month: z.string({ message: "O mes é obrigatório" }),
  year: z.string({ message: "O ano é obrigatório" }),
});

export const getHistoricalTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
  id: z.string().refine(IsValidObjectId, {
    message: "ID inválido",
  }),
});

export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type createTransactionBody = z.infer<typeof createTransactionSchema>;
export type getTransactionsQuery = z.infer<typeof getTransactionsSchema>;
export type getTransactionsSummaryQuery = z.infer<typeof getTransactionsSummarySchema>;
export type deleteTransactionParams = z.infer<typeof deleteTransactionSchema>;
