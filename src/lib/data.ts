import type { Loan, Payment, LoanAmortization, AddClientData } from "./types";

const mockPayments: Payment[] = [
  { id: 'pay1', fecha: '2024-05-15T12:00:00Z', monto: 250, capital: 227.08, interes: 22.92, folio: 'PAY-001' },
  { id: 'pay2', fecha: '2024-05-30T12:00:00Z', monto: 250, capital: 228.18, interes: 21.82, folio: 'PAY-002' },
  { id: 'pay3', fecha: '2024-06-15T12:00:00Z', monto: 250, capital: 229.22, interes: 20.78, folio: 'PAY-003' },
];

const mockAmortization: LoanAmortization[] = [
    { pago_numero: 1, fecha_limite: '2024-05-15', monto: 250, interes: 22.92, capital: 227.08, saldo_restante: 4772.92, estatus: 'Pagado' },
    { pago_numero: 2, fecha_limite: '2024-05-30', monto: 250, interes: 21.82, capital: 228.18, saldo_restante: 4544.74, estatus: 'Pagado' },
    { pago_numero: 3, fecha_limite: '2024-06-15', monto: 250, interes: 20.78, capital: 229.22, saldo_restante: 4315.52, estatus: 'Pagado' },
    { pago_numero: 4, fecha_limite: '2024-06-30', monto: 250, interes: 19.73, capital: 230.27, saldo_restante: 4085.25, estatus: 'Pendiente' },
    { pago_numero: 5, fecha_limite: '2024-07-15', monto: 250, interes: 18.68, capital: 231.32, saldo_restante: 3853.93, estatus: 'Programado' },
    { pago_numero: 6, fecha_limite: '2024-07-30', monto: 250, interes: 17.62, capital: 232.38, saldo_restante: 3621.55, estatus: 'Programado' },
    { pago_numero: 7, fecha_limite: '2024-08-15', monto: 250, interes: 16.56, capital: 233.44, saldo_restante: 3388.11, estatus: 'Programado' },
    { pago_numero: 8, fecha_limite: '2024-08-30', monto: 250, interes: 15.49, capital: 234.51, saldo_restante: 3153.60, estatus: 'Programado' },
    { pago_numero: 9, fecha_limite: '2024-09-15', monto: 250, interes: 14.42, capital: 235.58, saldo_restante: 2918.02, estatus: 'Programado' },
    { pago_numero: 10, fecha_limite: '2024-09-30', monto: 250, interes: 13.34, capital: 236.66, saldo_restante: 2681.36, estatus: 'Programado' },
    { pago_numero: 11, fecha_limite: '2024-10-15', monto: 250, interes: 12.26, capital: 237.74, saldo_restante: 2443.62, estatus: 'Programado' },
    { pago_numero: 12, fecha_limite: '2024-10-30', monto: 250, interes: 11.16, capital: 238.84, saldo_restante: 2204.78, estatus: 'Programado' },
];


let mockLoans: Loan[] = [
  {
    id: 'BM-98765',
    userId: 'cliente@bitmoney.com', // Ana Sofia Gutierrez
    clienteNombre: 'Ana Sofía Gutiérrez',
    clienteEmail: 'cliente@bitmoney.com',
    empresa: 'Tech Solutions Inc.',
    monto_prestado: 5000,
    pago_quincenal: 250,
    total_a_pagar: 6000,
    saldo_restante: 4315.52,
    progreso_porcentaje: (3 / 12) * 100, // 3 de 12 pagos
    estatus: 'activo',
    fecha_inicio: '2024-05-01T12:00:00Z',
    proximo_pago: '2024-06-30T12:00:00Z',
    historial_pagos: mockPayments,
    tasa_interes_anual: 5.5,
    quincenas_restantes: 9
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
    fecha_inicio: '2024-04-15T12:00:00Z',
    proximo_pago: '2024-06-05T12:00:00Z',
    historial_pagos: [
        { id: 'pay-temp', fecha: '2024-05-20T12:00:00Z', monto: 500, capital: 450, interes: 50, folio: 'PAY-003' },
    ],
    tasa_interes_anual: 5.5,
    quincenas_restantes: 22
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
    fecha_inicio: '2023-01-01T12:00:00Z',
    proximo_pago: new Date(0).toISOString(),
    historial_pagos: [],
    tasa_interes_anual: 5.5,
    quincenas_restantes: 0
  },
];

const mockUsers: { [key: string]: { role: 'admin' | 'client' | 'analista' } } = {
  'admin@bitmoney.com': { role: 'admin' },
  'cliente@bitmoney.com': { role: 'client' },
  'analista@bitmoney.com': { role: 'analista' },
};

// Simulate fetching user role
export const getUserRole = async (email: string): Promise<'admin' | 'client' | 'analista' | null> => {
  console.log(`Fetching role for ${email}`);
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  if (mockUsers[email]) {
    return mockUsers[email].role;
  }
  // Allow any other email to be a client for testing purposes
  if (email.includes('analista')) return 'analista';
  if (email.includes('admin')) return 'admin';
  if (email) return 'client';
  return null;
};

// Simulate fetching all loans for admin
export const getAdminLoans = async (): Promise<Loan[]> => {
  console.log('Fetching all loans for admin');
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockLoans;
};

// Simulate fetching a specific client's loan
export const getClientLoan = async (userId: string): Promise<{ loanData: Loan | null; amortizationData: LoanAmortization[] }> => {
  console.log(`Fetching loan for user ${userId}`);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Find loan by user's email which acts as ID in mock setup
  const loan = mockLoans.find(l => l.clienteEmail === userId);
  
  if (loan) {
    // If the specific client loan is found, return its data and the mock amortization
    if (loan.id === 'BM-98765') {
      return { loanData: loan, amortizationData: mockAmortization };
    }
    // For other clients, return loan data but empty amortization
    return { loanData: loan, amortizationData: [] };
  }

  return { loanData: null, amortizationData: [] };
};

// Simulate Cloud Function: adminCreateClientAndSendAccess
export const addClient = async (clientData: AddClientData): Promise<Loan> => {
    console.log("Simulating Cloud Function 'adminCreateClientAndSendAccess' with data:", clientData);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network and processing delay

    // 1. Evitar duplicados (simulación de chequeo en DB)
    const emailExists = mockLoans.some(loan => loan.clienteEmail.toLowerCase() === clientData.clienteEmail.toLowerCase());
    if (emailExists) {
        // En una función real, este error sería más específico.
        throw new Error('already-exists');
    }

    const { clienteNombre, clienteEmail, empresa, monto_prestado, plazo_quincenas, tasa_interes_mensual, fecha_inicio } = clientData;
    const uid = clienteEmail; // Usamos el email como UID para la simulación
    const tasaMensual = tasa_interes_mensual || 5; // default 5%
    const plazoQuincenas = plazo_quincenas || 24; // default 24 quincenas (1 año)

    // Cálculos del préstamo
    const tasaQuincenal = (tasaMensual / 100) / 2;
    const pago = monto_prestado * (tasaQuincenal * Math.pow(1 + tasaQuincenal, plazoQuincenas)) / (Math.pow(1 + tasaQuincenal, plazoQuincenas) - 1);
    const totalAPagar = pago * plazoQuincenas;
    const proximoPago = new Date(fecha_inicio);
    proximoPago.setDate(proximoPago.getDate() + 15);
    
    // 2 & 3. Crear Auth user y doc en /users/{uid} (simulado)
    const newUser = {
        uid,
        displayName: clienteNombre,
        email: clienteEmail,
        role: "cliente",
        empresa,
        createdAt: new Date().toISOString(),
        authLinked: true,
    };
    console.log("Simulating user creation and password reset link generation for:", newUser.email);
    // En una app real, aquí se crearía el usuario en Firebase Auth,
    // se generaría el enlace y se enviaría por correo.
    
    // 4. Crear doc en loans/{uid} (simulado)
    const newLoan: Loan = {
        id: `loan-${Math.random().toString(36).substring(2, 9)}`,
        userId: uid,
        clienteNombre: clienteNombre,
        clienteEmail: clienteEmail,
        empresa: empresa,
        monto_prestado: monto_prestado,
        pago_quincenal: pago,
        total_a_pagar: totalAPagar,
        saldo_restante: totalAPagar,
        progreso_porcentaje: 0,
        estatus: 'activo',
        fecha_inicio: fecha_inicio.toISOString(),
        proximo_pago: proximoPago.toISOString(),
        historial_pagos: [],
        tasa_interes_anual: tasaMensual * 12,
        quincenas_restantes: plazoQuincenas,
    };

    console.log("Simulating loan creation:", newLoan);
    
    // 5. Escribir auditoría (simulado)
    const auditLog = {
        actorUid: 'admin@bitmoney.com', // En una app real, sería context.auth.uid
        action: "adminCreateClientAndSendAccess",
        target: uid,
        payload: { email: clienteEmail, monto: monto_prestado, fecha_inicio: fecha_inicio.toISOString() },
        ts: new Date().toISOString()
    };
    console.log("Simulating audit log write:", auditLog);

    mockLoans.unshift(newLoan); // Add to the beginning of the array to appear first

    // Respuesta simulada
    return newLoan;
};

// Simulate deleting a client from our mock database
export const deleteClient = async (loanId: string): Promise<void> => {
  console.log(`Deleting loan ${loanId} from mock DB`);
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

  const loanIndex = mockLoans.findIndex(loan => loan.id === loanId);
  if (loanIndex !== -1) {
    mockLoans.splice(loanIndex, 1);
  } else {
    console.warn(`Loan with id ${loanId} not found.`);
  }
};

export const registerPayment = (loanId: string, amount: number, date: Date): Loan | null => {
    const loanIndex = mockLoans.findIndex(loan => loan.id === loanId);
    if (loanIndex === -1) {
        return null;
    }

    const loan = mockLoans[loanIndex];
    
    // Simplified interest/capital calculation
    const tasaQuincenal = (loan.tasa_interes_anual / 100) / 24;
    const interestPart = loan.saldo_restante * tasaQuincenal;
    const capitalPart = amount - interestPart;

    const newPayment: Payment = {
        id: `pay-${Math.random().toString(36).substring(2, 9)}`,
        fecha: date.toISOString(),
        monto: amount,
        interes: interestPart,
        capital: capitalPart,
        folio: `FOL-${Date.now()}`.substring(0, 12),
    };

    loan.historial_pagos.push(newPayment);
    
    const newSaldoRestante = loan.saldo_restante - capitalPart;
    loan.saldo_restante = newSaldoRestante > 0 ? newSaldoRestante : 0;
    
    const totalPaid = loan.total_a_pagar - loan.saldo_restante;
    loan.progreso_porcentaje = (totalPaid / loan.total_a_pagar) * 100;
    
    loan.quincenas_restantes = Math.max(0, loan.quincenas_restantes - 1);
    
    if (loan.saldo_restante <= 0) {
        loan.estatus = 'pagado';
        loan.saldo_restante = 0;
        loan.progreso_porcentaje = 100;
    } else {
        const nextPaymentDate = new Date(loan.proximo_pago);
        nextPaymentDate.setDate(nextPaymentDate.getDate() + 15);
        loan.proximo_pago = nextPaymentDate.toISOString();
    }

    mockLoans[loanIndex] = loan;
    
    return loan;
}
