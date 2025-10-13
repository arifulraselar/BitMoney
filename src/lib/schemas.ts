import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

export const EditLoanSchema = z.object({
  monto_prestado: z.number().positive({ message: "El monto debe ser un número positivo." }),
  pago_quincenal: z.number().positive({ message: "El pago debe ser un número positivo." }),
  estatus: z.enum(["activo", "pagado", "atrasado"], {
    errorMap: () => ({ message: "Por favor, selecciona un estado válido." }),
  }),
});

export type EditLoanSchemaType = z.infer<typeof EditLoanSchema>;
