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

import { PhotoForm } from "./PhotoForm";

type Props = {
  tatuajeId: number;
};

export function PhotoDialog({ tatuajeId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Nueva foto</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Agregar foto</DialogTitle>

            <DialogDescription>
              Guarda una imagen del proceso del tatuaje.
            </DialogDescription>
          </DialogHeader>

          <PhotoForm tatuajeId={tatuajeId} onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
