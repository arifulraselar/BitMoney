"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { Loan } from "@/lib/types";
import { Users, DollarSign, TrendingUp, CalendarClock } from "lucide-react";
import { useMemo } from "react";
import { subDays, isAfter } from 'date-fns';

interface SummaryCardsProps {
  loans: Loan[];
}

export function SummaryCards({ loans }: SummaryCardsProps) {
  const summary = useMemo(() => {
    const totalPrestado = loans.reduce((acc, loan) => acc + loan.monto_prestado, 0);
    const clientesActivos = loans.filter(loan => loan.estatus === 'activo').length;
    
    const ingresosDelMes = loans
      .flatMap(loan => loan.historial_pagos)
      .filter(payment => new Date(payment.fecha).getMonth() === new Date().getMonth() && new Date(payment.fecha).getFullYear() === new Date().getFullYear())
      .reduce((acc, payment) => acc + payment.monto, 0);

    const sevenDaysFromNow = subDays(new Date(), -7);
    const proximosPagos = loans.filter(loan => loan.estatus === 'activo' && isAfter(sevenDaysFromNow, new Date(loan.proximo_pago))).length;

    return { totalPrestado, clientesActivos, ingresosDelMes, proximosPagos };
  }, [loans]);

  const metrics = [
    {
      title: "Total Prestado",
      value: formatCurrency(summary.totalPrestado),
      icon: DollarSign,
    },
    {
      title: "Clientes Activos",
      value: summary.clientesActivos,
      icon: Users,
    },
    {
      title: "Ingresos del Mes",
      value: formatCurrency(summary.ingresosDelMes),
      icon: TrendingUp,
    },
    {
      title: "Próximos Pagos (7d)",
      value: summary.proximosPagos,
      icon: CalendarClock,
    },
  ];

  return (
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
  );
}
