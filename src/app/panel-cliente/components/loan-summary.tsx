"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Loan } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, Calendar, Landmark } from "lucide-react";

interface LoanSummaryProps {
  loan: Loan;
}

export function LoanSummary({ loan }: LoanSummaryProps) {
  
  const metrics = [
    {
      title: "Monto Prestado",
      value: formatCurrency(loan.loanAmount),
      icon: DollarSign,
      description: null
    },
    {
      title: "Pago Quincenal",
      value: formatCurrency(loan.fortnightlyPayment),
      icon: Calendar,
      description: `Incluye ${loan.interestRate}% de interés...`
    },
    {
      title: "Total a Pagar",
      value: formatCurrency(loan.loanAmount + (loan.loanAmount * loan.interestRate) / 100),
      icon: Landmark,
      description: null
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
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
            {metric.description && (
                <p className="text-xs text-muted-foreground">{metric.description}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
