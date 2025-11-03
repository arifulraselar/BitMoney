"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getClientLoan } from "@/lib/data";
import type { Loan, LoanAmortization } from "@/lib/types";
import { LoanDetails } from "./components/loan-details";
import { PaymentHistory } from "./components/payment-history";
import { LoanSummary } from "./components/loan-summary";
import { AmortizationTable } from "./components/amortization-table";
import { Logo } from "@/components/icons/logo";
import  axios from 'axios';

export default function ClientDashboardPage() {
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
      //   // In a real app, this would fetch from Firestore based on user.uid
      //   const { loanData, amortizationData } = await getClientLoan(user.uid);
      //   console.log("Fetched loan data:", amortizationData);
      //  // setLoan(loanData);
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
          <h1 className="font-headline text-2xl text-foreground">Bienvenido a Bitmoney.mx</h1>
          <p className="mt-2 text-muted-foreground">Actualmente no tienes préstamos activos.</p>
          <p className="mt-1 text-sm text-muted-foreground">Contacta a un administrador para más información.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-xl font-bold text-foreground">
              Panel de Control de Préstamo de Nómina
            </h1>
            <p className="text-sm text-muted-foreground">Resumen detallado de tu préstamo actual.</p>
          </div>
        </div>
        <div className="text-right text-sm">
          <p className="font-medium text-foreground">Cliente: {loan.clienteNombre}</p>
          <p className="text-muted-foreground">ID Préstamo: {loan.uid?.toUpperCase()}</p>
        </div>
      </header>

      <LoanSummary loan={loan} />
      <LoanDetails loan={loan} />
      <AmortizationTable data={amortization} />
    </div>
  );
}
