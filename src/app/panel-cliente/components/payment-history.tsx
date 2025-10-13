"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Loan } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

interface PaymentHistoryProps {
  loan: Loan;
}

export function PaymentHistory({ loan }: PaymentHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Historial de Pagos</CardTitle>
        <CardDescription>
          Un registro de todos los pagos que has realizado.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead className="text-right">Monto</TableHead>
              <TableHead>Folio</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loan.historial_pagos.length > 0 ? (
              loan.historial_pagos.slice().reverse().map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{formatDate(payment.fecha)}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(payment.monto)}
                  </TableCell>
                  <TableCell>{payment.folio}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No se han registrado pagos.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
