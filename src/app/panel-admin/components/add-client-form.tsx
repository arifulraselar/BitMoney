"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useToast } from "@/hooks/use-toast"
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
import type { Loan } from "@/lib/types"
import { AddClientSchema, type AddClientSchemaType } from "@/lib/schemas"
import { addClient } from "@/lib/data"

interface AddClientFormProps {
    onSave: (data: Loan) => void;
    onCancel: () => void;
}

export function AddClientForm({ onSave, onCancel }: AddClientFormProps) {
    const { toast } = useToast()

    const form = useForm<AddClientSchemaType>({
        resolver: zodResolver(AddClientSchema),
        defaultValues: {
            clienteNombre: "",
            clienteEmail: "",
            empresa: "",
            monto_prestado: 0,
        }
    })

    async function onSubmit(data: AddClientSchemaType) {
        // In a real app, this would be a server action.
        // Here we call a function that modifies our mock data source.
        const newLoan = await addClient(data);
        
        onSave(newLoan)
        toast({
            title: "Cliente Agregado",
            description: `El cliente ${data.clienteNombre} ha sido agregado exitosamente.`,
        })
    }
    
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="clienteNombre"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nombre del Cliente</FormLabel>
                            <FormControl>
                                <Input placeholder="Juan Pérez" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="clienteEmail"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Correo Electrónico</FormLabel>
                            <FormControl>
                               <Input placeholder="juan.perez@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="empresa"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Empresa</FormLabel>
                            <FormControl>
                               <Input placeholder="Innovatech" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="monto_prestado"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Monto a Prestar</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button type="submit">Guardar Cliente</Button>
                </div>
            </form>
        </Form>
    )
}
