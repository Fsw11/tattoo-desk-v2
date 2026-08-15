"use client";

import { useState } from "react";

import type { Cliente } from "@/types/cliente";

import { TattooForm } from "./TattooForm";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

type Props = {
  cliente: Cliente;
};

export function TattooDialog({ cliente }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>+ Nuevo tatuaje</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Nuevo tatuaje</DialogTitle>

          <DialogDescription>
            Registra un nuevo proyecto para este cliente.
          </DialogDescription>
        </DialogHeader>

        <TattooForm cliente={cliente} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
