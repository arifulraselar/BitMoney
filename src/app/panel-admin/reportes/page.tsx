"use client";

import { useEffect, useState } from "react";
import { getAdminLoans } from "@/lib/data";
import type { Loan } from "@/lib/types";
import { SummaryCards } from "../components/summary-cards";
import { ClientsTable } from "../components/clients-table";
import { Loader2 } from "lucide-react";
import { columns } from "../components/columns";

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
      <h1 className="font-headline text-3xl font-semibold text-foreground">
        Reporte General de Préstamos
      </h1>
      <SummaryCards loans={loans} />
      <ClientsTable 
        columns={columns} 
        data={loans}
        title="Detalle de Todos los Préstamos"
        description="Un listado completo de todos los préstamos activos, pagados y atrasados."
      />
    </div>
  );
}
