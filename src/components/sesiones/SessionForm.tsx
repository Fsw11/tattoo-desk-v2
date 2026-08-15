"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearSesion } from "@/actions/sesiones";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  tatuajeId: number;
  onSuccess?: () => void;
};

export function SessionForm({ tatuajeId, onSuccess }: Props) {
  const [fecha, setFecha] = useState("");
  const [horas, setHoras] = useState("");
  const [precio, setPrecio] = useState("");
  const [notas, setNotas] = useState("");

  const [loading, setLoading] = useState(false);

  async function guardar() {
    if (!fecha) {
      toast.error("Selecciona la fecha de la sesión.");
      return;
    }

    setLoading(true);

    const result = await crearSesion({
      tatuajeId,
      fecha: new Date(fecha),
      horas: horas ? Number(horas) : undefined,
      precio: precio ? Number(precio) : undefined,
      notas,
    });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);

    setFecha("");
    setHoras("");
    setPrecio("");
    setNotas("");

    onSuccess?.();
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Fecha</Label>

        <Input
          type="datetime-local"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />
      </div>

      <div>
        <Label>Horas trabajadas</Label>

        <Input
          type="number"
          placeholder="Ej. 4"
          value={horas}
          onChange={(e) => setHoras(e.target.value)}
        />
      </div>

      <div>
        <Label>Precio sesión</Label>

        <Input
          type="number"
          placeholder="Ej. 2000"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
      </div>

      <div>
        <Label>Notas</Label>

        <Textarea
          placeholder="Detalles de la sesión..."
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
        />
      </div>

      <Button onClick={guardar} disabled={loading}>
        {loading ? "Guardando..." : "Guardar sesión"}
      </Button>
    </div>
  );
}
