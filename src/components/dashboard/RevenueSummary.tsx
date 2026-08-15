import { DollarSign } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  pagos: {
    id: number;
    monto: number;
    tipo: string;
    fecha: Date;

    tatuaje: {
      nombre: string;

      cliente: {
        nombre: string;
      };
    };
  }[];
};

function tipoPagoTexto(tipo: string) {
  switch (tipo) {
    case "ANTICIPO":
      return "Anticipo";

    case "ABONO":
      return "Abono";

    case "LIQUIDACION":
      return "Liquidación";

    default:
      return tipo;
  }
}

export function RevenueSummary({ pagos }: Props) {
  const total = pagos.reduce((suma, pago) => suma + pago.monto, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Resumen de ingresos
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            Últimos pagos registrados
          </p>

          <p className="text-3xl font-bold">${total.toLocaleString()}</p>
        </div>

        {pagos.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay pagos registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {pagos.map((pago) => (
              <div key={pago.id} className="border-b pb-3 last:border-0">
                <p className="font-medium">{pago.tatuaje.cliente.nombre}</p>

                <p className="text-sm text-muted-foreground">
                  {pago.tatuaje.nombre}
                </p>

                <div className="flex justify-between text-sm mt-1">
                  <span>{tipoPagoTexto(pago.tipo)}</span>

                  <span className="font-semibold">${pago.monto}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
