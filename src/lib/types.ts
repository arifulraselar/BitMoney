import type { User as FirebaseUser } from "firebase/auth";

export interface User extends FirebaseUser {
  role?: 'admin' | 'client';
}

export type Payment = {
  id: string;
  fecha: string;
  monto: number;
  folio: string;
};

export type Loan = {
  id: string;
  userId: string;
  clienteNombre: string;
  clienteEmail: string;
  empresa: string;
  monto_prestado: number;
  pago_quincenal: number;
  total_a_pagar: number;
  saldo_restante: number;
  progreso_porcentaje: number;
  estatus: 'activo' | 'pagado' | 'atrasado';
  proximo_pago: string;
  historial_pagos: Payment[];
};
