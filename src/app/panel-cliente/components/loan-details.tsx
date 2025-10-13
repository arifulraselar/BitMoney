"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Loan } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, Landmark, CalendarCheck2, Banknote, Percent, PiggyBank, CalendarClock } from "lucide-react";

interface LoanDetailsProps {
  loan: Loan;
}

export function LoanDetails({ loan }: LoanDetailsProps) {
  
  const totalQuincenas = loan.historial_pagos.length + loan.quincenas_restantes;
  const quincenasPagadas = loan.historial_pagos.length;

  const progressMetrics = [
    {
        title: "Saldo Pagado",
        value: formatCurrency(loan.total_a_pagar - loan.saldo_restante),
        icon: PiggyBank
    },
    {
        title: "Saldo Restante",
        value: formatCurrency(loan.saldo_restante),
        icon: Banknote
    },
    {
        title: "Próximo Pago",
        value: loan.estatus === 'pagado' ? 'N/A' : formatDate(loan.proximo_pago),
        icon: CalendarClock
    },
    {
        title: "Total Quincenas",
        value: totalQuincenas,
        icon: Calendar
    }
  ]

  return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Progreso del Préstamo</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Progress value={loan.progreso_porcentaje} className="w-full" />
            <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">
                    Pagado {quincenasPagadas} de {totalQuincenas} quincenas
                </span>
                <span className="text-foreground font-medium">
                {loan.progreso_porcentaje.toFixed(2)}% completado
                </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 md:grid-cols-4">
            {progressMetrics.map(metric => (
                <div key={metric.title} className="flex items-start gap-3">
                    <div className="rounded-md bg-muted p-2">
                        <metric.icon className="h-5 w-5 text-muted-foreground"/>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">{metric.title}</p>
                        <p className="text-base font-bold text-foreground">{metric.value}</p>
                    </div>
                </div>
            ))}
          </div>
        </CardContent>
      </Card>
  );
}
