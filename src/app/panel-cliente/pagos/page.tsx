"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getClientLoan } from "@/lib/data";
import type { Loan, LoanAmortization } from "@/lib/types";
import { AmortizationTable } from "../components/amortization-table";
import axios  from 'axios';

export default function ClientPaymentsPage() {
  const { user } = useAuth();
  const [loan, setLoan] = useState<Loan | null>(null);
  const [amortization, setAmortization] = useState<LoanAmortization[]>([]);
  const [loading, setLoading] = useState(true);

    const fetchLoanData = async () => {
    try {
      setLoading(true);
  
       const res = await axios.get(`/api/client/${user.uid}`);
  
      if (!res.data.success) {
        throw new Error( "Failed to fetch clients");
      }
  
      // Firestore থেকে আসা data.data হচ্ছে মূল ক্লায়েন্ট লিস্ট
      setLoan(res.data.data || []);
      setAmortization(res.data.data.payments || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      // const fetchLoanData = async () => {
      //   setLoading(true);
      //   const { loanData, amortizationData } = await getClientLoan(user.uid);
      //   setLoan(loanData);
      //   setAmortization(amortizationData);
      //   setLoading(false);
      // };
      fetchLoanData();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!loan) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <h1 className="font-headline text-2xl text-foreground">No hay datos de préstamos</h1>
        <p className="mt-2 text-muted-foreground">
          Actualmente no tienes préstamos activos para mostrar un calendario de pagos.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-headline text-xl font-bold text-foreground">
              Calendario de Pagos
            </h1>
            <p className="text-sm text-muted-foreground">Desglose detallado de tus pagos programados y realizados.</p>
          </div>
          <div className="text-right text-sm">
          <p className="font-medium text-foreground">Cliente: {loan.clienteNombre}</p>
          <p className="text-muted-foreground">ID Préstamo: {loan.uid}</p>
        </div>
      </header>
      <AmortizationTable data={amortization} />
    </div>
  );
}
