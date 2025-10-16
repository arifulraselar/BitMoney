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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Loan, Payment } from "@/lib/types"
import { EditLoanForm } from "./edit-loan-form"
import { RegisterPaymentForm } from "./register-payment-form"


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
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  const meta = table.options.meta as {
    onUpdateLoan?: (loan: TData) => void;
    onDeleteLoan?: (loanId: string) => void;
    onRegisterPayment?: (loanId: string, payment: Omit<Payment, 'id' | 'capital' | 'interes' | 'folio'>) => void;
  };

  const handleUpdate = (updatedLoan: Loan) => {
    if (meta.onUpdateLoan) {
      meta.onUpdateLoan(updatedLoan as TData);
    }
    setIsEditDialogOpen(false);
  }

  const handleDelete = () => {
    if (meta.onDeleteLoan) {
        meta.onDeleteLoan(loan.id);
    }
    setIsDeleteDialogOpen(false);
  }

  const handlePayment = (paymentData: Omit<Payment, 'id' | 'capital' | 'interes' | 'folio'>) => {
    if (meta.onRegisterPayment) {
        meta.onRegisterPayment(loan.id, paymentData);
    }
    setIsPaymentDialogOpen(false);
  }

  return (
    <>
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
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
              <DialogTrigger asChild onSelect={() => setIsEditDialogOpen(true)}>
                <DropdownMenuItem>Editar Préstamo</DropdownMenuItem>
              </DialogTrigger>
              <DropdownMenuItem onSelect={() => setIsPaymentDialogOpen(true)} disabled={loan.estatus === 'pagado'}>
                  Registrar Pago
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive focus:bg-destructive/10"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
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
            <EditLoanForm loan={loan} onSave={handleUpdate} onCancel={() => setIsEditDialogOpen(false)} />
          </DialogContent>
        </Dialog>
        
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
                <DialogTitle>Registrar Pago</DialogTitle>
                <DialogDescription>
                    Registra un nuevo pago para el préstamo de {loan.clienteNombre}.
                </DialogDescription>
            </DialogHeader>
            <RegisterPaymentForm loan={loan} onSave={handlePayment} onCancel={() => setIsPaymentDialogOpen(false)} />
        </DialogContent>
      </Dialog>
      
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Esto eliminará permanentemente al
              cliente y todos los datos de su préstamo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}