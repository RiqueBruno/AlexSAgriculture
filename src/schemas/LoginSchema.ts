import { z } from "zod";

export const loginSchema = z.object({
  userName: z.string().min(4, {
    message: "Nome de usuário inválido",
  }),
  password: z
    .string()
    .min(6, { message: "Senha deve ter no mínimo 6 caracteres" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
