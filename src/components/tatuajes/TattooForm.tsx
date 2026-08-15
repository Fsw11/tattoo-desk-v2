"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearTatuaje, editarTatuaje } from "@/actions/tatuajes";

import type { Cliente } from "@/types/cliente";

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

type TatuajeEditar = {
  id: number;
  nombre: string;
  descripcion: string | null;
  estilo: string | null;
  zona: string | null;
  precio: number | null;
  anticipo: number | null;
  estado: "PENDIENTE" | "EN_PROCESO" | "PAUSADO" | "TERMINADO" | "CANCELADO";
};

type Props = {
  cliente: Cliente;

  tatuaje?: TatuajeEditar;

  onSuccess?: () => void;
};

export function TattooForm({ cliente, tatuaje, onSuccess }: Props) {
  const [nombre, setNombre] = useState(tatuaje?.nombre ?? "");

  const [descripcion, setDescripcion] = useState(tatuaje?.descripcion ?? "");

  const [estilo, setEstilo] = useState(tatuaje?.estilo ?? "");

  const [zona, setZona] = useState(tatuaje?.zona ?? "");

  const [precio, setPrecio] = useState(
    tatuaje?.precio ? String(tatuaje.precio) : "",
  );

  const [anticipo, setAnticipo] = useState(
    tatuaje?.anticipo ? String(tatuaje.anticipo) : "",
  );

  const [estado, setEstado] = useState<TatuajeEditar["estado"]>(
    tatuaje?.estado ?? "PENDIENTE",
  );

  const [loading, setLoading] = useState(false);

  async function guardar() {
    if (!nombre.trim()) {
      toast.error("El nombre del tatuaje es obligatorio.");

      return;
    }

    setLoading(true);

    const result = tatuaje
      ? await editarTatuaje(tatuaje.id, {
          nombre,
          descripcion,
          estilo,
          zona,
          precio: precio ? Number(precio) : undefined,

          anticipo: anticipo ? Number(anticipo) : undefined,

          estado,
        })
      : await crearTatuaje({
          nombre,

          descripcion,

          estilo,

          zona,

          precio: precio ? Number(precio) : undefined,

          anticipo: anticipo ? Number(anticipo) : undefined,

          clienteId: cliente.id,
        });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    onSuccess?.();
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Cliente</Label>

        <Input value={cliente.nombre} disabled />
      </div>

      <div>
        <Label>Nombre del tatuaje</Label>

        <Input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Dragón japonés"
        />
      </div>

      <div>
        <Label>Descripción</Label>

        <Textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Detalles del diseño..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Estilo</Label>

          <Input
            value={estilo}
            onChange={(e) => setEstilo(e.target.value)}
            placeholder="Realismo..."
          />
        </div>

        <div>
          <Label>Zona</Label>

          <Input
            value={zona}
            onChange={(e) => setZona(e.target.value)}
            placeholder="Brazo..."
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Precio total</Label>

          <Input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
          />
        </div>

        <div>
          <Label>Anticipo</Label>

          <Input
            type="number"
            value={anticipo}
            onChange={(e) => setAnticipo(e.target.value)}
          />
        </div>
      </div>

      {tatuaje && (
        <div>
          <Label>Estado</Label>

          <Select
            value={estado}
            onValueChange={(value) =>
              setEstado(value as TatuajeEditar["estado"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="PENDIENTE">Pendiente</SelectItem>

              <SelectItem value="EN_PROCESO">En proceso</SelectItem>

              <SelectItem value="PAUSADO">Pausado</SelectItem>

              <SelectItem value="TERMINADO">Terminado</SelectItem>

              <SelectItem value="CANCELADO">Cancelado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <Button disabled={loading} onClick={guardar} className="w-full">
        {loading
          ? "Guardando..."
          : tatuaje
            ? "Actualizar tatuaje"
            : "Crear tatuaje"}
      </Button>
    </div>
  );
}
