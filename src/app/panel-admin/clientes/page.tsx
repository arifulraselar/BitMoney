"use client";

import { useEffect, useState } from "react";
import { getAdminLoans, registerPayment } from "@/lib/data";
import type { Loan, Payment } from "@/lib/types";
import { ClientsTable } from "../components/clients-table";
import { Loader2 } from "lucide-react";
import { columns } from "../components/columns";
import { useToast } from "@/hooks/use-toast";

export default function AdminClientsPage() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchLoans = async () => {
  try {
    setLoading(true);

    const res = await fetch("/api/all-clients");
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to fetch clients");
    }

    // Firestore থেকে আসা data.data হচ্ছে মূল ক্লায়েন্ট লিস্ট
    setLoans(data.data || []);
  } catch (error) {
    console.error("Error fetching clients:", error);
    setLoans([]); // fallback
  } finally {
    setLoading(false);
  }
};

  
  useEffect(() => {
    fetchLoans();
  }, []);

  const handleUpdateLoan = (updatedLoan: Loan) => {
    setLoans((prevLoans) =>
      prevLoans.map((loan) =>
        loan.id === updatedLoan.id ? updatedLoan : loan
      )
    );
  };

  const handleAddLoan = async (newLoan: Loan) => {
    // The `addClient` function already updated the mock DB,
    // so we just need to refetch to update the UI.
    await fetchLoans();
  };

  const handleDeleteLoan = async (loanId: string) => {
    // NOTE: This now only updates local state.
    // The actual deletion happens in `src/lib/data.ts` but we reflect it here.
    setLoans((prevLoans) => prevLoans.filter((loan) => loan.id !== loanId));
    toast({
      title: "Cliente Eliminado",
      description: "El cliente y su préstamo han sido eliminados.",
      variant: "destructive",
    })
  };

  const handleRegisterPayment = (loanId: string, payment: Omit<Payment, 'id' | 'capital' | 'interes' | 'folio'>) => {
    const updatedLoan = registerPayment(loanId, payment.monto, new Date(payment.fecha));
    if (updatedLoan) {
      handleUpdateLoan(updatedLoan);
      toast({
        title: "Pago Registrado",
        description: `Se registró un pago de ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payment.monto)} para ${updatedLoan.clienteNombre}.`
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo registrar el pago."
      });
    }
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
        Administración de Clientes
      </h1>
      <ClientsTable 
        columns={columns} 
        data={loans}
        onUpdateLoan={handleUpdateLoan}
        onAddLoan={handleAddLoan}
        onDeleteLoan={handleDeleteLoan}
        onRegisterPayment={handleRegisterPayment}
        title="Todos los Clientes"
        description="Una lista completa de todos los clientes y sus préstamos."
      />
    </div>
  );
}
