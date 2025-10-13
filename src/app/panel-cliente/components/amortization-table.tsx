"use client"

import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { LoanAmortization } from "@/lib/types"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"


const getStatusVariant = (status: LoanAmortization['estatus']) => {
    switch (status) {
      case 'Pagado':
        return 'secondary';
      case 'Pendiente':
        return 'destructive';
      case 'Programado':
        return 'outline';
      default:
        return 'outline';
    }
};

export const columns: ColumnDef<LoanAmortization>[] = [
  {
    accessorKey: "pago_numero",
    header: "# Pago",
    cell: ({ row }) => <div className="font-medium">{row.getValue("pago_numero")}</div>,
  },
  {
    accessorKey: "fecha_limite",
    header: "Fecha Límite",
    cell: ({ row }) => <div>{formatDate(row.getValue("fecha_limite"))}</div>,
  },
  {
    accessorKey: "monto",
    header: () => <div className="text-right">Monto</div>,
    cell: ({ row }) => <div className="text-right">{formatCurrency(row.getValue("monto"))}</div>,
  },
  {
    accessorKey: "interes",
    header: () => <div className="text-right">Interés</div>,
    cell: ({ row }) => <div className="text-right">{formatCurrency(row.getValue("interes"))}</div>,
  },
  {
    accessorKey: "capital",
    header: () => <div className="text-right">Capital</div>,
    cell: ({ row }) => <div className="text-right">{formatCurrency(row.getValue("capital"))}</div>,
  },
  {
    accessorKey: "saldo_restante",
    header: () => <div className="text-right">Saldo Restante</div>,
    cell: ({ row }) => <div className="text-right font-semibold">{formatCurrency(row.getValue("saldo_restante"))}</div>,
  },
  {
    accessorKey: "estatus",
    header: "Estatus",
    cell: ({ row }) => (
      <Badge 
        variant={getStatusVariant(row.getValue("estatus"))} 
        className={cn("capitalize", {
            "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 border-green-200 dark:border-green-700": row.getValue("estatus") === 'Pagado',
            "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300 border-red-200 dark:border-red-700": row.getValue("estatus") === 'Pendiente',
        })}
      >
        {row.getValue("estatus")}
      </Badge>
    ),
  },
]


interface DataTableProps<TData, TValue> {
  data: TData[]
}

export function AmortizationTable<TData extends LoanAmortization, TValue>({
  data,
}: DataTableProps<TData, TValue>) {
  
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendario de Pagos</CardTitle>
        <CardDescription>Aquí puedes ver el desglose de todos tus pagos programados.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No hay datos de amortización disponibles.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
