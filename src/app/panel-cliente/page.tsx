"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getClientLoan } from "@/lib/data";
import type { Loan } from "@/lib/types";
import { LoanDetails } from "./components/loan-details";
import { PaymentHistory } from "./components/payment-history";

export default function ClientDashboardPage() {
  const { user } = useAuth();
  const [loan, setLoan] = useState<Loan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchLoanData = async () => {
        setLoading(true);
        const loanData = await getClientLoan(user.uid);
        setLoan(loanData);
        setLoading(false);
      };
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
          <h1 className="font-headline text-2xl text-foreground">Bienvenido a BitMoney</h1>
          <p className="mt-2 text-muted-foreground">Actualmente no tienes préstamos activos.</p>
          <p className="mt-1 text-sm text-muted-foreground">Contacta a un administrador para más información.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-semibold text-foreground">
        Resumen de tu Préstamo
      </h1>
      <LoanDetails loan={loan} />
      <PaymentHistory loan={loan} />
    </div>
  );
}
