"use client"

import { useState } from "react"
import { Row, Table } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Loan } from "@/lib/types"
import { EditLoanForm } from "./edit-loan-form"


interface DataTableRowActionsProps<TData> {
  row: Row<TData>
  table: Table<TData>
}

export function DataTableRowActions<TData extends Loan>({
  row,
  table,
}: DataTableRowActionsProps<TData>) {
  const loan = row.original;
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // The 'table' object is available via props and its meta object has our function
  const onUpdateLoan = (table.options.meta as any)?.onUpdateLoan;


  const handleUpdate = (updatedLoan: Loan) => {
    if (onUpdateLoan) {
      onUpdateLoan(updatedLoan);
    }
    setIsEditDialogOpen(false);
  }

  return (
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
          >
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Abrir menú</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DialogTrigger asChild>
            <DropdownMenuItem>Editar Préstamo</DropdownMenuItem>
          </DialogTrigger>
          <DropdownMenuItem>Registrar Pago</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
            Eliminar Cliente
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
       <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Préstamo</DialogTitle>
          <DialogDescription>
            Modifica los detalles del préstamo para {loan.clienteNombre}. Haz clic en guardar cuando termines.
          </DialogDescription>
        </DialogHeader>
        <EditLoanForm loan={loan} onSave={handleUpdate} onCancel={() => setIsEditDialogOpen(false)}/>
      </DialogContent>
    </Dialog>
  )
}