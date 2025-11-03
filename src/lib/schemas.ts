import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
  role: z.enum(['admin', 'client']).optional(),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

export const EditLoanSchema = z.object({
  loanAmount: z.number().positive({ message: "El monto debe ser un número positivo." }),
  fortnightlyPayment: z.number().optional(),
  status: z.enum(["active", "paid", "overdue"], {
    errorMap: () => ({ message: "Por favor, selecciona un estado válido." }),
  }),
});

export type EditLoanSchemaType = z.infer<typeof EditLoanSchema>;

export const AddClientSchema = z.object({
  clientName: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
  
  clientEmail: z.string().email({ message: "Por favor, introduce un correo válido." }),
  
  company: z.string().min(2, { message: "El nombre de la empresa es requerido." }),
  
  loanAmount: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({ required_error: "El monto es requerido." })
      .positive({ message: "El monto debe ser mayor a cero." })
  ),
  
  startDate: z.date({
    required_error: "La fecha de inicio es requerida.",
  }),
  
  termInFortnights: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({ invalid_type_error: "Debe ser un número" })
      .positive()
      .int()
      .optional()
  ),
  
   interestRate: z.preprocess(
    (val) => (String(val).trim() === '' ? undefined : Number(val)),
    z.number({ invalid_type_error: "Debe ser un número" })
      .positive()
      .optional()
  ),

  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});


export type AddClientSchemaType = z.infer<typeof AddClientSchema>;

export const RegisterPaymentSchema = z.object({
  monto: z.number().positive({ message: "El monto del pago debe ser mayor a cero." }),
  fecha: z.date({
    required_error: "La fecha del pago es requerida.",
  }),
});

export type RegisterPaymentSchemaType = z.infer<typeof RegisterPaymentSchema>;
