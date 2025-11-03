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
import  axios  from 'axios';
import { ca } from "date-fns/locale"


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

  const handleUpdate = async(updatedLoan: Loan) => {
    try{
      const res = await axios.patch("/api/update-client", {
      uid: updatedLoan.uid,
      loanAmount: updatedLoan.loanAmount,
      fortnightlyPayment: updatedLoan.fortnightlyPayment,
      status: updatedLoan.status,
    });
    console.log("Updated loan:", updatedLoan);
    if (meta.onUpdateLoan) {
      meta.onUpdateLoan(updatedLoan as TData);
    }
    setIsEditDialogOpen(false);
  }
  catch(error){
    console.error("Error updating loan:", error); 
  }
  }

  const handleDelete =async() => {
    try{
      console.log("Deleting client with UID:", loan.uid);
    // ✅ সার্ভারে DELETE রিকোয়েস্ট পাঠাও
    const response = await axios.delete("/api/delete-client", {
      data: { uid: loan.uid },
    });
    if (meta.onDeleteLoan) {
        meta.onDeleteLoan(loan.uid);
    }
    setIsDeleteDialogOpen(false);
  }
  catch(error){
    console.error("Error deleting client:", error); 
  }
  }

  const handlePayment =async (paymentData: Omit<Payment, 'id' | 'capital' | 'interes' | 'folio'>) => {
   
    try{
        const res = await axios.post("/api/add-payment", {
      uid: loan.uid,
      paymentAmount: paymentData.monto,
      date: paymentData.fecha, // "2025-11-03"
    });
    console.log("Registering payment for loan ID:", loan.id, paymentData);
    if (meta.onRegisterPayment) {
        meta.onRegisterPayment(loan.id, paymentData);
    }
    setIsPaymentDialogOpen(false);
  }
  catch(error){
    console.error("Error registering payment:", error); 
  }}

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
              <DropdownMenuItem onSelect={() => setIsPaymentDialogOpen(true)} disabled={loan.status === 'paid'}>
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