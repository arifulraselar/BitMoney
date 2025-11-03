"use client";

import { useEffect, useState } from "react";
import { getAdminLoans, registerPayment } from "@/lib/data";
import type { Loan, Payment } from "@/lib/types";
import { SummaryCards } from "./components/summary-cards";
import { ClientsTable } from "./components/clients-table";
import { Loader2 } from "lucide-react";
import { columns } from "./components/columns";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart } from "lucide-react";

export default function AdminDashboardPage() {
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

  const handleAddLoan = async (newLoan: Loan) => {
    // The `addClient` function already updated the mock DB,
    // so we just need to refetch to update the UI.
    await fetchLoans();
  };

  const handleDeleteLoan = (loanId: string) => {
    // In a real app, you'd call a server action to delete from DB
    // Here, we'll just filter the local state for now.
    // await deleteClient(loanId);
    setLoans((prevLoans) => prevLoans.filter((loan) => loan.id !== loanId));
     toast({
      title: "Cliente Eliminado",
      description: "El cliente y su préstamo han sido eliminados.",
      variant: "destructive",
    });
  };

  const handleUpdateLoan = (updatedLoan: Loan) => {
    setLoans((prevLoans) =>
      prevLoans.map((loan) =>
        loan.id === updatedLoan.id ? updatedLoan : loan
      )
    );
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
        Inicio y Resumen de KPIs
      </h1>
      <SummaryCards loans={loans} />
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Evolución de Cartera</CardTitle>
            <CardDescription>Próximamente: Gráfica de evolución de la cartera activa.</CardDescription>
          </CardHeader>
          <CardContent className="flex h-60 items-center justify-center text-muted-foreground">
            <div className="text-center">
              <BarChart className="mx-auto h-12 w-12" />
              <p>Gráfica en construcción</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Cobranza vs. Meta</CardTitle>
            <CardDescription>Próximamente: Gráfica de seguimiento de la cobranza mensual.</CardDescription>
          </CardHeader>
          <CardContent className="flex h-60 items-center justify-center text-muted-foreground">
            <div className="text-center">
              <BarChart className="mx-auto h-12 w-12" />
              <p>Gráfica en construcción</p>
            </div>
          </CardContent>
        </Card>
      </div>
      <ClientsTable 
        columns={columns} 
        data={loans}
        onUpdateLoan={handleUpdateLoan}
        onAddLoan={handleAddLoan}
        onDeleteLoan={handleDeleteLoan}
        onRegisterPayment={handleRegisterPayment}
        title="Clientes Recientes"
        description="Un resumen de los préstamos y clientes más recientes."
        showAddButton={false}
      />
    </div>
  );
}
