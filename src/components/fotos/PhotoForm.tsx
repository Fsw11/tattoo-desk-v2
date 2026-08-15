"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearFoto } from "@/actions/fotos";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  tatuajeId: number;
  onSuccess?: () => void;
};

export function PhotoForm({ tatuajeId, onSuccess }: Props) {
  const [url, setUrl] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const [loading, setLoading] = useState(false);

  async function guardar() {
    if (!url) {
      toast.error("Ingresa la URL de la imagen.");
      return;
    }

    setLoading(true);

    const result = await crearFoto({
      tatuajeId,

      url,

      descripcion,
    });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    setUrl("");

    setDescripcion("");

    onSuccess?.();
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>URL de la imagen</Label>

        <Input
          placeholder="https://..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div>
        <Label>Descripción</Label>

        <Textarea
          placeholder="Ej. Diseño inicial, avance, resultado final..."
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
      </div>

      <Button onClick={guardar} disabled={loading}>
        {loading ? "Guardando..." : "Guardar foto"}
      </Button>
    </div>
  );
}
