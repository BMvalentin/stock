import { z } from "zod";

export const esquemaEmpleado = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio")
    .max(120, "Máximo 120 caracteres"),
  email: z.email({ message: "Correo electrónico inválido" }),
  rol: z.enum(["ADMIN", "EMPLEADO"], { message: "Rol inválido" }),
});

export const esquemaRol = z.enum(["ADMIN", "EMPLEADO"], {
  message: "Rol inválido",
});
