import { z } from "zod";

export const clienteSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),

  telefono: z
    .string()
    .min(10, "El teléfono debe tener al menos 10 dígitos")
    .max(15),

  email: z.string().email("Correo inválido").optional().or(z.literal("")),

  instagram: z.string().optional().or(z.literal("")),

  direccion: z.string().optional().or(z.literal("")),

  alergias: z.string().optional().or(z.literal("")),

  enfermedades: z.string().optional().or(z.literal("")),

  notas: z.string().optional().or(z.literal("")),
});

export type ClienteFormData = z.infer<typeof clienteSchema>;
