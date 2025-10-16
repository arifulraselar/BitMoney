import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

export const EditLoanSchema = z.object({
  monto_prestado: z.number().positive({ message: "El monto debe ser un número positivo." }),
  pago_quincenal: z.number().optional(),
  estatus: z.enum(["activo", "pagado", "atrasado"], {
    errorMap: () => ({ message: "Por favor, selecciona un estado válido." }),
  }),
});

export type EditLoanSchemaType = z.infer<typeof EditLoanSchema>;

export const AddClientSchema = z.object({
  clienteNombre: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
  clienteEmail: z.string().email({ message: "Por favor, introduce un correo válido." }),
  empresa: z.string().min(2, { message: "El nombre de la empresa es requerido." }),
  monto_prestado: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({ required_error: "El monto es requerido." }).positive({ message: "El monto debe ser mayor a cero." })
  ),
  fecha_inicio: z.date({
    required_error: "La fecha de inicio es requerida.",
  }),
  plazo_quincenas: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({invalid_type_error: "Debe ser un número"}).positive().int().optional()
  ),
  tasa_interes_mensual: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({invalid_type_error: "Debe ser un número"}).positive().optional()
  ),
});

export type AddClientSchemaType = z.infer<typeof AddClientSchema>;

export const RegisterPaymentSchema = z.object({
  monto: z.number().positive({ message: "El monto del pago debe ser mayor a cero." }),
  fecha: z.date({
    required_error: "La fecha del pago es requerida.",
  }),
});

export type RegisterPaymentSchemaType = z.infer<typeof RegisterPaymentSchema>;
