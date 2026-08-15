"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import type { Cliente } from "@/types/cliente";
import type { Cita } from "@/types/cita";

import { editarCita } from "@/actions/citas";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  cita: Cita | null;
  clientes?: Cliente[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EditAppointmentDialog({
  cita,
  clientes = [],
  open,
  onOpenChange,
}: Props) {
  const [clienteId, setClienteId] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [motivo, setMotivo] = useState("");
  const [notas, setNotas] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cita) return;

    const fechaCita = new Date(cita.fecha);

    setClienteId(String(cita.clienteId));
    setFecha(fechaCita.toISOString().split("T")[0]);
    setHora(fechaCita.toTimeString().slice(0, 5));
    setMotivo(cita.motivo ?? "");
    setNotas(cita.notas ?? "");
  }, [cita]);

  async function guardarCambios() {
    if (!cita) return;

    if (!clienteId || !fecha || !hora) {
      toast.error("Completa cliente, fecha y hora.");
      return;
    }

    setLoading(true);

    const fechaCompleta = new Date(`${fecha}T${hora}`);

    const result = await editarCita(cita.id, {
      clienteId: Number(clienteId),
      fecha: fechaCompleta,
      motivo,
      notas,
    });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Editar cita</DialogTitle>

          <DialogDescription>
            Modifica la información de la cita.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Cliente</Label>

            <Select value={clienteId} onValueChange={setClienteId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un cliente" />
              </SelectTrigger>

              <SelectContent>
                {clientes.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground">
                    No hay clientes disponibles
                  </div>
                ) : (
                  clientes.map((cliente) => (
                    <SelectItem key={cliente.id} value={String(cliente.id)}>
                      {cliente.nombre}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Fecha</Label>

              <Input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>

            <div>
              <Label>Hora</Label>

              <Input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label>Motivo</Label>

            <Input value={motivo} onChange={(e) => setMotivo(e.target.value)} />
          </div>

          <div>
            <Label>Notas</Label>

            <Textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>

          <Button disabled={loading} onClick={guardarCambios}>
            {loading ? "Guardando..." : "Guardar cambios"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
