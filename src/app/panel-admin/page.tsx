"use client";

import { useEffect, useState } from "react";
import { getAdminLoans } from "@/lib/data";
import type { Loan } from "@/lib/types";
import { SummaryCards } from "./components/summary-cards";
import { ClientsTable } from "./components/clients-table";
import { Loader2 } from "lucide-react";
import { columns } from "./components/columns";

export default function AdminDashboardPage() {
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

  const handleUpdateLoan = (updatedLoan: Loan) => {
    setLoans((prevLoans) =>
      prevLoans.map((loan) =>
        loan.id === updatedLoan.id ? updatedLoan : loan
      )
    );
  };

  const handleAddLoan = (newLoan: Loan) => {
    setLoans((prevLoans) => [newLoan, ...prevLoans]);
  };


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
        Dashboard de Administrador
      </h1>
      <SummaryCards loans={loans} />
      <ClientsTable 
        columns={columns} 
        data={loans}
        onUpdateLoan={handleUpdateLoan}
        onAddLoan={handleAddLoan}
        title="Clientes Recientes"
        description="Un resumen de los préstamos y clientes más recientes."
      />
    </div>
  );
}
