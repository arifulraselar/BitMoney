"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { Loan } from "@/lib/types";
import { Users, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";
import { useMemo } from "react";
import { isThisMonth, parseISO } from 'date-fns';

interface SummaryCardsProps {
  loans: Loan[];
}

export function SummaryCards({ loans }: SummaryCardsProps) {
  const summary = useMemo(() => {
    const activeLoans = loans.filter(loan => loan.estatus === 'activo' || loan.estatus === 'atrasado');
    const carteraActiva = activeLoans.reduce((acc, loan) => acc + loan.saldo_restante, 0);
    
    const clientesActivos = new Set(activeLoans.map(loan => loan.userId)).size;

    const ingresosInteresMes = loans
      .flatMap(loan => loan.historial_pagos)
      .filter(payment => payment.interes && isThisMonth(parseISO(payment.fecha)))
      .reduce((acc, payment) => acc + (payment.interes || 0), 0);

    const totalLoansActivos = activeLoans.length;
    const loansAtrasados = loans.filter(loan => loan.estatus === 'atrasado').length;
    const morosidad = totalLoansActivos > 0 ? (loansAtrasados / totalLoansActivos) * 100 : 0;

    return { carteraActiva, clientesActivos, ingresosInteresMes, morosidad };
  }, [loans]);

  const metrics = [
    {
      title: "Cartera Activa",
      value: formatCurrency(summary.carteraActiva),
      icon: DollarSign,
    },
    {
      title: "Clientes Activos",
      value: summary.clientesActivos,
      icon: Users,
    },
    {
      title: "Ingresos por Interés (Mes)",
      value: formatCurrency(summary.ingresosInteresMes),
      icon: TrendingUp,
    },
    {
      title: "Índice de Morosidad",
      value: `${summary.morosidad.toFixed(2)}%`,
      icon: AlertTriangle,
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
