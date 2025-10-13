import type { Loan, Payment, User } from "./types";

const mockPayments: Payment[] = [
  { id: 'pay1', fecha: '2024-05-15T12:00:00Z', monto: 250, folio: 'PAY-001' },
  { id: 'pay2', fecha: '2024-05-30T12:00:00Z', monto: 250, folio: 'PAY-002' },
];

const mockLoans: Loan[] = [
  {
    id: 'loan1',
    userId: 'client1',
    clienteNombre: 'Juan Pérez',
    clienteEmail: 'juan.perez@example.com',
    empresa: 'Tech Solutions Inc.',
    monto_prestado: 5000,
    pago_quincenal: 250,
    total_a_pagar: 6000,
    saldo_restante: 5500,
    progreso_porcentaje: 8.33,
    estatus: 'activo',
    proximo_pago: '2024-06-15T12:00:00Z',
    historial_pagos: mockPayments,
  },
  {
    id: 'loan2',
    userId: 'client2',
    clienteNombre: 'Maria García',
    clienteEmail: 'maria.garcia@example.com',
    empresa: 'Innovatech',
    monto_prestado: 10000,
    pago_quincenal: 500,
    total_a_pagar: 12000,
    saldo_restante: 10000,
    progreso_porcentaje: 16.67,
    estatus: 'atrasado',
    proximo_pago: '2024-06-05T12:00:00Z',
    historial_pagos: [
        { id: 'pay3', fecha: '2024-05-20T12:00:00Z', monto: 500, folio: 'PAY-003' },
    ],
  },
   {
    id: 'loan3',
    userId: 'client3',
    clienteNombre: 'Carlos Rodriguez',
    clienteEmail: 'carlos.rodriguez@example.com',
    empresa: 'Global Exports',
    monto_prestado: 2000,
    pago_quincenal: 100,
    total_a_pagar: 2400,
    saldo_restante: 0,
    progreso_porcentaje: 100,
    estatus: 'pagado',
    proximo_pago: new Date(0).toISOString(),
    historial_pagos: [],
  },
];

const mockUsers: { [key: string]: { role: 'admin' | 'client' } } = {
  'admin@bitmoney.com': { role: 'admin' },
  'cliente@bitmoney.com': { role: 'client' },
  'juan.perez@example.com': { role: 'client' },
};

// Simulate fetching user role
export const getUserRole = async (email: string): Promise<'admin' | 'client' | null> => {
  console.log(`Fetching role for ${email}`);
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  if (mockUsers[email]) {
    return mockUsers[email].role;
  }
  if (email.includes('cliente')) return 'client';
  return null;
};

// Simulate fetching all loans for admin
export const getAdminLoans = async (): Promise<Loan[]> => {
  console.log('Fetching all loans for admin');
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockLoans;
};

// Simulate fetching a specific client's loan
export const getClientLoan = async (userId: string): Promise<Loan | null> => {
  console.log(`Fetching loan for user ${userId}`);
  await new Promise(resolve => setTimeout(resolve, 1000));
  // In a real app, you'd query Firestore: where("userId", "==", userId)
  // For this mock, we find by email.
  const loan = mockLoans.find(l => l.clienteEmail === userId);
  if(loan) return loan;

  if (userId === 'cliente@bitmoney.com') {
      return mockLoans[0];
  }
  return null;
};
