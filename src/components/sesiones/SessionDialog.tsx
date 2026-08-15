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

import { SessionForm } from "./SessionForm";

type Props = {
  tatuajeId: number;
};

export function SessionDialog({ tatuajeId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Nueva sesión</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Nueva sesión de tatuaje</DialogTitle>

            <DialogDescription>
              Registra el avance del proyecto.
            </DialogDescription>
          </DialogHeader>

          <SessionForm tatuajeId={tatuajeId} onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
