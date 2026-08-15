"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { PaymentForm } from "./PaymentForm";

type Props = {
  tatuajeId: number;
};

export function PaymentDialog({ tatuajeId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Nuevo pago</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Registrar pago</DialogTitle>

            <DialogDescription>
              Agrega un anticipo, abono o liquidación.
            </DialogDescription>
          </DialogHeader>

          <PaymentForm tatuajeId={tatuajeId} onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
