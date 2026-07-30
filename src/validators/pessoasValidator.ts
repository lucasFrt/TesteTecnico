import { z } from "zod";

export const pessoaSchema = z.object({
  apelido: z
    .string({ error: "apelido é obrigatório e deve ser uma string" })
    .max(32, "apelido deve ter no máximo 32 caracteres"),
  nome: z
    .string({ error: "nome é obrigatório e deve ser uma string" })
    .max(100, "nome deve ter no máximo 100 caracteres"),
  nascimento: z
    .string({ error: "nascimento é obrigatório e deve ser uma string" })
    .regex(/^\d{4}-\d{2}-\d{2}$/, "nascimento deve estar no formato AAAA-MM-DD"),
  stack: z
    .array(
      z.string({ error: "cada item da stack deve ser uma string" })
        .max(32, "cada item da stack deve ter no máximo 32 caracteres")
    )
    .nullable()
    .optional(),
});

export type PessoaInput = z.infer<typeof pessoaSchema>;
