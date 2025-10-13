"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Loan } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, Landmark, CalendarCheck2 } from "lucide-react";

interface LoanDetailsProps {
  loan: Loan;
}

export function LoanDetails({ loan }: LoanDetailsProps) {
  const getStatusVariant = (status: Loan['estatus']) => {
    switch (status) {
      case 'activo':
        return 'default';
      case 'pagado':
        return 'secondary';
      case 'atrasado':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const metrics = [
    {
      title: "Monto Prestado",
      value: formatCurrency(loan.monto_prestado),
      icon: DollarSign,
    },
    {
      title: "Pago Quincenal",
      value: formatCurrency(loan.pago_quincenal),
      icon: Calendar,
    },
    {
      title: "Total a Pagar",
      value: formatCurrency(loan.total_a_pagar),
      icon: Landmark,
    },
    {
      title: "Próximo Pago",
      value: loan.estatus === 'pagado' ? 'N/A' : formatDate(loan.proximo_pago),
      icon: CalendarCheck2,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{metric.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Progreso del Préstamo</span>
            <Badge variant={getStatusVariant(loan.estatus)} className="capitalize">{loan.estatus}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={loan.progreso_porcentaje} className="w-full" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {formatCurrency(loan.total_a_pagar - loan.saldo_restante)} pagado
            </span>
            <span className="text-foreground font-medium">
              {loan.progreso_porcentaje.toFixed(2)}% completado
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
