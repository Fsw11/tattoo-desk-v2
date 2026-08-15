"use client";

import { useState } from "react";
import { toast } from "sonner";

import type { Cita } from "@/types/cita";
import type { Cliente } from "@/types/cliente";

import { cambiarEstadoCita } from "@/actions/citas";

import { EditAppointmentDialog } from "./EditAppointmentDialog";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

type Props = {
  cita: Cita | null;
  clientes: Cliente[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AppointmentDetailDialog({
  cita,
  clientes,
  open,
  onOpenChange,
}: Props) {
  const [editarOpen, setEditarOpen] = useState(false);

  async function actualizarEstado(
    estado: "CONFIRMADA" | "FINALIZADA" | "CANCELADA",
  ) {
    if (!cita) return;

    const result = await cambiarEstadoCita(cita.id, estado);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);

    onOpenChange(false);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          {!cita ? (
            <div className="py-6 text-center text-muted-foreground">
              No hay información disponible.
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Detalle de la cita</DialogTitle>

                <DialogDescription>
                  Información de la cita programada.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <p>
                  <strong>Cliente:</strong> {cita.cliente.nombre}
                </p>

                <p>
                  <strong>Teléfono:</strong> {cita.cliente.telefono}
                </p>

                <p>
                  <strong>Fecha:</strong>{" "}
                  {new Date(cita.fecha).toLocaleString("es-MX")}
                </p>

                <p>
                  <strong>Motivo:</strong> {cita.motivo || "-"}
                </p>

                <p>
                  <strong>Notas:</strong> {cita.notas || "-"}
                </p>

                <p>
                  <strong>Estado:</strong> {cita.estado}
                </p>
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <Button variant="outline" onClick={() => setEditarOpen(true)}>
                  Editar
                </Button>

                <Button
                  variant="outline"
                  onClick={() => actualizarEstado("CONFIRMADA")}
                >
                  Confirmar
                </Button>

                <Button
                  variant="outline"
                  onClick={() => actualizarEstado("FINALIZADA")}
                >
                  Finalizar
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => actualizarEstado("CANCELADA")}
                >
                  Cancelar
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <EditAppointmentDialog
        cita={cita}
        clientes={clientes}
        open={editarOpen}
        onOpenChange={setEditarOpen}
      />
    </>
  );
}
