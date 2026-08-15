"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Cliente } from "@/types/cliente";
import { crearCliente, editarCliente } from "@/actions/clientes";
import { clienteSchema, ClienteFormData } from "@/lib/validations/cliente";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ClientFormProps = {
  cliente?: Cliente;
  onSuccess?: () => void;
};

export function ClientForm({ cliente, onSuccess }: ClientFormProps) {
  const editando = !!cliente;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: {
      nombre: "",
      telefono: "",
      email: "",
      instagram: "",
      direccion: "",
      alergias: "",
      enfermedades: "",
      notas: "",
    },
  });

  useEffect(() => {
    if (cliente) {
      reset({
        nombre: cliente.nombre,
        telefono: cliente.telefono,
        email: cliente.email ?? "",
        instagram: cliente.instagram ?? "",
        direccion: cliente.direccion ?? "",
        alergias: cliente.alergias ?? "",
        enfermedades: cliente.enfermedades ?? "",
        notas: cliente.notas ?? "",
      });
    } else {
      reset({
        nombre: "",
        telefono: "",
        email: "",
        instagram: "",
        direccion: "",
        alergias: "",
        enfermedades: "",
        notas: "",
      });
    }
  }, [cliente, reset]);

  async function onSubmit(data: ClienteFormData) {
    const result = editando
      ? await editarCliente(cliente.id, data)
      : await crearCliente(data);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(
      editando
        ? "Cliente actualizado correctamente."
        : "Cliente guardado correctamente.",
    );

    reset();

    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input id="nombre" {...register("nombre")} />
        {errors.nombre && (
          <p className="text-sm text-destructive mt-1">
            {errors.nombre.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="telefono">Teléfono</Label>
        <Input id="telefono" {...register("telefono")} />
        {errors.telefono && (
          <p className="text-sm text-destructive mt-1">
            {errors.telefono.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Correo electrónico</Label>
        <Input id="email" type="email" {...register("email")} />
      </div>

      <div>
        <Label htmlFor="instagram">Instagram</Label>
        <Input id="instagram" {...register("instagram")} />
      </div>

      <div>
        <Label htmlFor="direccion">Dirección</Label>
        <Input id="direccion" {...register("direccion")} />
      </div>

      <div>
        <Label htmlFor="alergias">Alergias</Label>
        <Input id="alergias" {...register("alergias")} />
      </div>

      <div>
        <Label htmlFor="enfermedades">Enfermedades</Label>
        <Input id="enfermedades" {...register("enfermedades")} />
      </div>

      <div>
        <Label htmlFor="notas">Notas</Label>
        <Input id="notas" {...register("notas")} />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Guardando..."
            : editando
              ? "Actualizar Cliente"
              : "Guardar Cliente"}
        </Button>
      </div>
    </form>
  );
}
