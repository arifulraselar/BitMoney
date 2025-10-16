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
import { useAuth } from "@/hooks/use-auth"
import { useState } from "react"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Copy } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { es } from 'date-fns/locale';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"

interface AddClientFormProps {
    onSave: (data: Loan) => void;
    onCancel: () => void;
}

export function AddClientForm({ onSave, onCancel }: AddClientFormProps) {
    const { toast } = useToast()
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [resetLink, setResetLink] = useState('');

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
        if (!user) {
            toast({
                variant: "destructive",
                title: "No autenticado",
                description: "Debes iniciar sesión para realizar esta acción.",
            });
            return;
        }

        setIsSubmitting(true);
        
        try {
            const createClient = httpsCallable(functions, "adminCreateClientAndSendAccess");
            const result: any = await createClient({ 
                fullName: data.clienteNombre,
                email: data.clienteEmail,
                empresa: data.empresa,
                monto: data.monto_prestado
            });
            
            if (result.data.ok) {
                toast({
                    title: "✅ Cliente agregado exitosamente",
                    description: `El cliente ${data.clienteNombre} ha sido creado.`,
                });
                
                if (result.data.resetLink) {
                    setResetLink(result.data.resetLink);
                    setShowSuccessDialog(true);
                } else {
                    onCancel(); // Close the form dialog if no link
                }
                // Refetch logic is handled by the parent component, so we don't call onSave here
                // as the new loan will be picked up by the real-time listener.
            } else {
                throw new Error("La función devolvió un error inesperado.");
            }
        } catch (error: any) {
            console.error(error);
            let description = "No pudimos crear el cliente. Intenta de nuevo.";
            if (error.code === 'functions/unauthenticated') {
                description = "No tienes permiso para realizar esta acción.";
            } else if (error.code === 'functions/invalid-argument') {
                description = "Faltan datos obligatorios o son inválidos.";
            } else if (error.message.includes('already-exists')) { // Fallback for simulated error
                description = "Un cliente con ese correo electrónico ya está registrado.";
                form.setError("clienteEmail", { message: description });
            }
            
            toast({
                variant: "destructive",
                title: "Error al crear cliente",
                description: description,
            });
        } finally {
            setIsSubmitting(false);
        }
    }
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(resetLink);
        toast({
            title: "Copiado",
            description: "Enlace de acceso copiado al portapapeles."
        })
    }

    return (
        <>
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
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Guardando..." : "Guardar y Enviar Acceso"}
                        </Button>
                    </div>
                </form>
            </Form>

            <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¡Cliente Creado!</AlertDialogTitle>
                        <AlertDialogDescription>
                           Se ha generado un enlace de acceso para el nuevo cliente. Cópialo y envíalo para que pueda establecer su contraseña e iniciar sesión.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="reset-link">Enlace de Acceso Único</Label>
                        <div className="flex items-center space-x-2">
                            <Input id="reset-link" value={resetLink} readOnly />
                            <Button variant="outline" size="icon" onClick={copyToClipboard}>
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => {
                            setShowSuccessDialog(false);
                            onCancel();
                        }}>
                            Cerrar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}
