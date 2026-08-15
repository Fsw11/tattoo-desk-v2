"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

import { eliminarTatuaje } from "@/actions/tatuajes";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

type Props = {
  tatuajeId: number;
  nombre: string;
  onSuccess?: () => void;
};

export function DeleteTattooDialog({ tatuajeId, nombre, onSuccess }: Props) {
  const [loading, setLoading] = useState(false);

  async function eliminar() {
    setLoading(true);

    const result = await eliminarTatuaje(tatuajeId);

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    onSuccess?.();
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm">
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Eliminar tatuaje?</AlertDialogTitle>

          <AlertDialogDescription>
            Vas a eliminar:
            <strong className="block mt-2">{nombre}</strong>
            <span className="block mt-2">
              Esta acción no se puede deshacer.
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>

          <AlertDialogAction onClick={eliminar} disabled={loading}>
            {loading ? "Eliminando..." : "Eliminar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
