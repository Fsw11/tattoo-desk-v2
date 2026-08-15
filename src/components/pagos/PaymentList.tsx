"use client";

import { toast } from "sonner";

import { eliminarPago } from "@/actions/pagos";

import { Button } from "@/components/ui/button";

import { PaymentDialog } from "./PaymentDialog";

type Pago = {
  id: number;
  monto: number;
  tipo: "ANTICIPO" | "ABONO" | "LIQUIDACION";
  fecha: Date;
  notas: string | null;
};

type Props = {
  tatuajeId: number;
  pagos: Pago[];
};

function tipoTexto(tipo: string) {
  switch (tipo) {
    case "ANTICIPO":
      return "Anticipo";

    case "LIQUIDACION":
      return "Liquidación";

    default:
      return "Abono";
  }
}

function formatoFecha(fecha: Date) {
  return new Date(fecha).toLocaleDateString("es-MX");
}

export function PaymentList({ tatuajeId, pagos }: Props) {
  async function borrar(id: number) {
    const confirmar = confirm("¿Eliminar este pago?");

    if (!confirmar) return;

    const result = await eliminarPago(id, tatuajeId);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);
  }

  const total = pagos.reduce((sum, pago) => sum + pago.monto, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Pagos</h2>

          <p className="text-sm text-muted-foreground">
            Control de ingresos del tatuaje.
          </p>
        </div>

        <PaymentDialog tatuajeId={tatuajeId} />
      </div>

      <div className="rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">Total pagado</p>

        <p className="text-2xl font-bold">${total}</p>
      </div>

      {pagos.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No hay pagos registrados.
        </div>
      ) : (
        <div className="space-y-4">
          {pagos.map((pago) => (
            <div key={pago.id} className="rounded-xl border p-4 space-y-2">
              <p>
                <strong>Tipo:</strong> {tipoTexto(pago.tipo)}
              </p>

              <p>
                <strong>Monto:</strong> ${pago.monto}
              </p>

              <p>
                <strong>Fecha:</strong> {formatoFecha(pago.fecha)}
              </p>

              <p>
                <strong>Notas:</strong> {pago.notas || "-"}
              </p>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => borrar(pago.id)}
              >
                Eliminar
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
