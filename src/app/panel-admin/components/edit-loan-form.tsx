"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { Loan } from "@/lib/types"
import { EditLoanSchema, type EditLoanSchemaType } from "@/lib/schemas"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"


interface EditLoanFormProps {
    loan: Loan;
    onSave: (data: Loan) => void;
    onCancel: () => void;
}

export function EditLoanForm({ loan, onSave, onCancel }: EditLoanFormProps) {
    const { toast } = useToast()

    const form = useForm<EditLoanSchemaType>({
        resolver: zodResolver(EditLoanSchema),
        defaultValues: {
            monto_prestado: loan.monto_prestado,
            pago_quincenal: loan.pago_quincenal ?? 0,
            estatus: loan.estatus,
        }
    })

    function onSubmit(data: EditLoanSchemaType) {
        // In a real app, this would call a server action to update the DB
        const updatedLoan = {
            ...loan,
            ...data
        }
        onSave(updatedLoan)
        toast({
            title: "Préstamo actualizado",
            description: `El préstamo de ${loan.clienteNombre} ha sido actualizado.`,
        })
    }
    
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="monto_prestado"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Monto Prestado</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="pago_quincenal"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Pago Quincenal</FormLabel>
                            <FormControl>
                               <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="estatus"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Estatus del Préstamo</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecciona un estado" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="activo">Activo</SelectItem>
                                    <SelectItem value="pagado">Pagado</SelectItem>
                                    <SelectItem value="atrasado">Atrasado</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button type="submit">Guardar Cambios</Button>
                </div>
            </form>
        </Form>
    )
}
