import type { User as FirebaseUser } from "firebase/auth";
import { AddClientSchema } from "./schemas";
import { z } from "zod";

export interface User extends FirebaseUser {
  role?: 'admin' | 'client';
}

export type Payment = {
  id: string;
  fecha: string;
  monto: number;
  capital?: number;
  interes?: number;
  folio: string;
};

export type Loan = {
  id: string;
  userId: string;
  clienteNombre: string;
  clienteEmail:string;
  empresa: string;
  monto_prestado: number;
  pago_quincenal: number | undefined;
  total_a_pagar: number;
  saldo_restante: number;
  progreso_porcentaje: number;
  estatus: 'activo' | 'pagado' | 'atrasado';
  fecha_inicio: string;
  proximo_pago: string;
  historial_pagos: Payment[];
  tasa_interes_anual: number;
  quincenas_restantes: number;
};

export type LoanAmortization = {
  pago_numero: number;
  fecha_limite: string;
  monto: number;
  interes: number;
  capital: number;
  saldo_restante: number;
  estatus: 'Pagado' | 'Pendiente' | 'Programado';
};

export type AddClientData = z.infer<typeof AddClientSchema>;
