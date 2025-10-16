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
import { useAuth } from "@/hooks/use-auth"
import { useState } from "react"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { es } from 'date-fns/locale';

interface AddClientFormProps {
    onSave: (data: Loan) => void;
    onCancel: () => void;
}

export function AddClientForm({ onSave, onCancel }: AddClientFormProps) {
    const { toast } = useToast()
    const { role } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<AddClientSchemaType>({
        resolver: zodResolver(AddClientSchema),
        defaultValues: {
            clienteNombre: "",
            clienteEmail: "",
            empresa: "",
            monto_prestado: "",
            plazo_quincenas: "",
            tasa_interes_mensual: "",
            fecha_inicio: new Date(),
        }
    })

    async function onSubmit(data: AddClientSchemaType) {
        setIsSubmitting(true);
        const hasPermissions = role === 'admin' || role === 'analista';

        if (!hasPermissions) {
            toast({
                variant: "destructive",
                title: "Acción no permitida",
                description: "No tienes permisos para realizar esta acción.",
            })
            setIsSubmitting(false);
            return;
        }

        try {
            const newLoan = await addClient(data);
            onSave(newLoan);
            toast({
                title: "Cliente Creado Exitosamente",
                description: `Cliente: ${newLoan.clienteNombre}. Préstamo inicial por ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(newLoan.monto_prestado)}.`,
            });
        } catch (error: any) {
            let description = "No pudimos crear el cliente. Intenta de nuevo.";
            if (error.message === 'already-exists') {
                description = "Ese correo electrónico ya está registrado.";
                form.setError("clienteEmail", { message: description });
            } else if (error.message === 'permission-denied') {
                description = "No tienes permiso para crear clientes.";
            } else if (error.message === 'invalid-argument') {
                description = "Revisa los datos. Hay campos inválidos.";
            }
            
            toast({
                variant: "destructive",
                title: "Error al crear cliente",
                description: description,
            })

            if (error.message === 'already-exists') {
                form.setFocus("clienteEmail");
            }
        } finally {
            setIsSubmitting(false);
        }
    }
    
    const canSubmit = role === 'admin' || role === 'analista';

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full overflow-hidden">
                <ScrollArea className="flex-1 pr-6 -mr-6">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-muted-foreground">Datos del Cliente</p>
                        <FormField
                            control={form.control}
                            name="clienteNombre"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nombre del Cliente</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Juan Pérez" {...field} disabled={isSubmitting} />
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
                                    <Input placeholder="juan.perez@example.com" {...field} disabled={isSubmitting} />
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
                                    <Input placeholder="Innovatech" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    
                    <Separator className="my-4" />

                    <div className="space-y-4">
                        <p className="text-sm font-medium text-muted-foreground">Datos del Préstamo</p>
                        <FormField
                            control={form.control}
                            name="monto_prestado"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Monto a Prestar</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} disabled={isSubmitting} placeholder="5000" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="fecha_inicio"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Fecha de Inicio del Préstamo</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                        )}
                                        disabled={isSubmitting}
                                        >
                                        {field.value ? (
                                            format(field.value, "PPP", { locale: es })
                                        ) : (
                                            <span>Elige una fecha</span>
                                        )}
                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="plazo_quincenas"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Plazo (quincenas)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} disabled={isSubmitting} placeholder="12" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="tasa_interes_mensual"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Interés mensual (%)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} disabled={isSubmitting} placeholder="5" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                </ScrollArea>

                <div className="flex justify-end gap-2 pt-4 border-t -mx-6 px-6">
                    <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={isSubmitting || !canSubmit}>
                        {isSubmitting ? "Guardando..." : "Guardar Cliente"}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
