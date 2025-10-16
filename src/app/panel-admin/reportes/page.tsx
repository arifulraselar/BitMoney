"use client";

import { useEffect, useState } from "react";
import { getAdminLoans } from "@/lib/data";
import type { Loan } from "@/lib/types";
import { SummaryCards } from "../components/summary-cards";
import { Loader2 } from "lucide-react";
import { FinancialIndicators } from "../components/financial-indicators";
import { Separator } from "@/components/ui/separator";

export default function AdminReportsPage() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoans = async () => {
      setLoading(true);
      const loansData = await getAdminLoans();
      setLoans(loansData);
      setLoading(false);
    };
    fetchLoans();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-semibold text-foreground">
          Reporte General
        </h1>
        <p className="text-muted-foreground">Un resumen del estado actual de la cartera.</p>
      </div>
      <SummaryCards loans={loans} />
      
      <Separator className="my-8" />

      <div>
        <h2 className="font-headline text-2xl font-semibold text-foreground">
          Indicadores Financieros Clave
        </h2>
        <p className="text-muted-foreground">Métricas históricas y de rendimiento sobre el capital y los intereses.</p>
      </div>
      <FinancialIndicators loans={loans} />

    </div>
  );
}
