import type { User as FirebaseUser } from "firebase/auth";
import { AddClientSchema } from "./schemas";
import { z } from "zod";

export interface User extends FirebaseUser {
  role?: 'admin' | 'client' | 'analista';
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
  userId: string; // Corresponds to client_uid in Firestore
  clienteNombre: string; // Corresponds to fullName from the users collection
  clienteEmail: string; // Corresponds to email from the users collection
  empresa: string;
  monto_prestado: number; // Corresponds to principal
  pago_quincenal: number | undefined; // Needs to be calculated
  total_a_pagar: number; // Needs to be calculated
  saldo_restante: number; // Corresponds to saldo_pendiente
  progreso_porcentaje: number; // Needs to be calculated
  estatus: 'activo' | 'pagado' | 'atrasado'; // Corresponds to status
  fecha_inicio: string; // Corresponds to created_at
  proximo_pago: string; // Needs to be calculated
  historial_pagos: Payment[];
  tasa_interes_anual: number; // Needs to be calculated or stored
  quincenas_restantes: number; // Needs to be calculated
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
