"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearCita } from "@/actions/citas";
import type { Cliente } from "@/types/cliente";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
  clientes: Cliente[];
};

export function AppointmentDialog({ clientes }: Props) {
  const [open, setOpen] = useState(false);

  const [clienteId, setClienteId] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [motivo, setMotivo] = useState("");
  const [notas, setNotas] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!clienteId || !fecha || !hora) {
      toast.error("Completa cliente, fecha y hora.");
      return;
    }

    setLoading(true);

    const fechaCompleta = new Date(`${fecha}T${hora}`);

    const result = await crearCita({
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

    setClienteId("");
    setFecha("");
    setHora("");
    setMotivo("");
    setNotas("");

    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Nueva Cita</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Nueva Cita</DialogTitle>

          <DialogDescription>Registra una cita del estudio.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Cliente</Label>

            <Select value={clienteId} onValueChange={setClienteId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona cliente" />
              </SelectTrigger>

              <SelectContent>
                {clientes.map((cliente) => (
                  <SelectItem key={cliente.id} value={String(cliente.id)}>
                    {cliente.nombre}
                  </SelectItem>
                ))}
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

            <Input
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ej. Tatuaje brazo completo"
            />
          </div>

          <div>
            <Label>Notas</Label>

            <Textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Detalles del diseño, referencias..."
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>

          <Button disabled={loading} onClick={handleSubmit}>
            {loading ? "Guardando..." : "Guardar cita"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
