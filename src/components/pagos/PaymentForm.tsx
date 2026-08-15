"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearPago } from "@/actions/pagos";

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
  tatuajeId: number;
  onSuccess?: () => void;
};

export function PaymentForm({ tatuajeId, onSuccess }: Props) {
  const [monto, setMonto] = useState("");
  const [tipo, setTipo] = useState<"ANTICIPO" | "ABONO" | "LIQUIDACION">(
    "ABONO",
  );

  const [notas, setNotas] = useState("");

  const [loading, setLoading] = useState(false);

  async function guardar() {
    if (!monto) {
      toast.error("Ingresa el monto del pago.");
      return;
    }

    setLoading(true);

    const result = await crearPago({
      tatuajeId,
      monto: Number(monto),
      tipo,
      notas,
    });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    setMonto("");
    setTipo("ABONO");
    setNotas("");

    onSuccess?.();
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Monto</Label>

        <Input
          type="number"
          placeholder="Ej. 2000"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />
      </div>

      <div>
        <Label>Tipo de pago</Label>

        <Select
          value={tipo}
          onValueChange={(value) =>
            setTipo(value as "ANTICIPO" | "ABONO" | "LIQUIDACION")
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="ANTICIPO">Anticipo</SelectItem>

            <SelectItem value="ABONO">Abono</SelectItem>

            <SelectItem value="LIQUIDACION">Liquidación</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Notas</Label>

        <Textarea
          placeholder="Detalle del pago..."
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
        />
      </div>

      <Button onClick={guardar} disabled={loading}>
        {loading ? "Guardando..." : "Guardar pago"}
      </Button>
    </div>
  );
}
