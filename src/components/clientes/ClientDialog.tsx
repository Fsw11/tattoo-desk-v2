"use client";

import { useEffect, useState } from "react";

import type { Cliente } from "@/types/cliente";

import { ClientForm } from "./ClientForm";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ClientDialogProps = {
  cliente?: Cliente;
  onClose?: () => void;
};

export function ClientDialog({ cliente, onClose }: ClientDialogProps) {
  const [open, setOpen] = useState(false);

  const editando = !!cliente;

  useEffect(() => {
    if (editando) {
      setOpen(true);
    }
  }, [editando, cliente]);

  function handleOpenChange(value: boolean) {
    setOpen(value);

    if (!value) {
      onClose?.();
    }
  }

  return (
    <>
      {!editando && (
        <Button onClick={() => setOpen(true)}>Nuevo Cliente</Button>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {editando ? "Editar Cliente" : "Nuevo Cliente"}
            </DialogTitle>

            <DialogDescription>
              {editando
                ? "Modifica la información del cliente."
                : "Captura la información del nuevo cliente."}
            </DialogDescription>
          </DialogHeader>

          <ClientForm
            cliente={cliente}
            onSuccess={() => handleOpenChange(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
