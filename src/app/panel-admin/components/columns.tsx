"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDate } from "@/lib/utils"
import type { Loan } from "@/lib/types"

import { DataTableRowActions } from "./data-table-row-actions"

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

export const columns: ColumnDef<Loan>[] = [
  {
    accessorKey: "clienteNombre",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Cliente
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const loan = row.original as Loan;
      return (
        <div>
          <div className="font-medium">{loan.clienteNombre}</div>
          <div className="text-sm text-muted-foreground">{loan.clienteEmail}</div>
        </div>
      )
    }
  },
  {
    accessorKey: "empresa",
    header: "Empresa",
  },
  {
    accessorKey: "estatus",
    header: "Estatus del Préstamo",
    cell: ({ row }) => (
      <div className="capitalize">
        <Badge variant={getStatusVariant(row.getValue("estatus"))}>
            {row.getValue("estatus")}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "monto_prestado",
    header: ({ column }) => (
        <div className="text-right">
            <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
            Monto
            <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        </div>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("monto_prestado"))
      return <div className="text-right font-medium">{formatCurrency(amount)}</div>
    },
  },
  {
    accessorKey: "proximo_pago",
    header: "Próximo Pago",
    cell: ({ row }) => {
      const loan = row.original as Loan;
      if (loan.estatus === 'pagado') return <div className="text-center">-</div>;
      return <div>{formatDate(loan.proximo_pago)}</div>
    }
  },
  {
    id: "actions",
    cell: ({ row, table }) => {
        return <DataTableRowActions row={row} table={table} />
    }
  },
]
