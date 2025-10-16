"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { Loan } from "@/lib/types";
import { Library, PiggyBank, Receipt, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { useMemo } from "react";
import { isThisMonth, parseISO } from 'date-fns';

interface FinancialIndicatorsProps {
  loans: Loan[];
}

export function FinancialIndicators({ loans }: FinancialIndicatorsProps) {
  const indicators = useMemo(() => {
    const montoPrestadoTotal = loans.reduce((acc, loan) => acc + loan.monto_prestado, 0);

    const interesGeneradoHistorico = loans
      .flatMap(loan => loan.historial_pagos)
      .reduce((acc, payment) => acc + (payment.interes || 0), 0);

    const pagosRecibidosMes = loans
      .flatMap(loan => loan.historial_pagos)
      .filter(payment => isThisMonth(parseISO(payment.fecha)))
      .reduce((acc, payment) => acc + payment.monto, 0);
      
    const montoEnMora = loans
        .filter(loan => loan.estatus === 'atrasado')
        .reduce((acc, loan) => acc + (loan.pago_quincenal || 0), 0);
    
    // Simulación simple para la tasa de recuperación.
    const pagosEsperados = loans
        .filter(l => l.estatus !== 'pagado')
        .reduce((acc, loan) => acc + (loan.pago_quincenal || 0) * loan.historial_pagos.length, 0);
    const pagosRecibidos = loans
        .filter(l => l.estatus !== 'pagado')
        .reduce((acc, loan) => acc + loan.historial_pagos.reduce((pAcc, p) => pAcc + p.monto, 0), 0);
    const tasaRecuperacion = pagosEsperados > 0 ? (pagosRecibidos / pagosEsperados) * 100 : 100;

    const interesPromedio = loans.length > 0
        ? loans.reduce((acc, loan) => acc + (loan.tasa_interes_anual / 12), 0) / loans.length
        : 0;


    return { montoPrestadoTotal, interesGeneradoHistorico, pagosRecibidosMes, montoEnMora, tasaRecuperacion, interesPromedio };
  }, [loans]);

  const metrics = [
    {
      title: "Monto Prestado (Histórico)",
      value: formatCurrency(indicators.montoPrestadoTotal),
      icon: Wallet,
    },
    {
      title: "Interés Generado (Histórico)",
      value: formatCurrency(indicators.interesGeneradoHistorico),
      icon: PiggyBank,
    },
    {
      title: "Pagos Recibidos (Mes)",
      value: formatCurrency(indicators.pagosRecibidosMes),
      icon: Receipt,
    },
    {
      title: "Monto en Mora",
      value: formatCurrency(indicators.montoEnMora),
      icon: TrendingDown,
    },
    {
      title: "Tasa de Recuperación",
      value: `${indicators.tasaRecuperacion.toFixed(2)}%`,
      icon: TrendingUp,
    },
    {
      title: "Interés Promedio Mensual",
      value: `${indicators.interesPromedio.toFixed(2)}%`,
      icon: Library,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
