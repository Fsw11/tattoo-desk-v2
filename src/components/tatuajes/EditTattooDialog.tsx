"use client";

import { useState } from "react";

import { Pencil } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { TattooForm } from "./TattooForm";

import type { Cliente } from "@/types/cliente";

type Tatuaje = {
  id: number;
  nombre: string;
  descripcion: string | null;
  estilo: string | null;
  zona: string | null;
  precio: number | null;
  anticipo: number | null;
  estado: "PENDIENTE" | "EN_PROCESO" | "PAUSADO" | "TERMINADO" | "CANCELADO";
};

type Props = {
  cliente: Cliente;
  tatuaje: Tatuaje;
};

export function EditTattooDialog({ cliente, tatuaje }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Editar tatuaje</DialogTitle>
        </DialogHeader>

        <TattooForm
          cliente={cliente}
          tatuaje={tatuaje}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
