"use client";

import type { Tatuaje } from "@/types/tatuaje";

import { TattooDialog } from "./TattooDialog";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  cliente: {
    id: number;
    nombre: string;
  };

  tatuajes: Tatuaje[];
};

function estadoTexto(estado: Tatuaje["estado"]) {
  switch (estado) {
    case "EN_PROCESO":
      return "En proceso";

    case "TERMINADO":
      return "Terminado";

    case "PAUSADO":
      return "Pausado";

    case "CANCELADO":
      return "Cancelado";

    default:
      return "Pendiente";
  }
}

export function TattooList({ cliente, tatuajes }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Tatuajes</CardTitle>

        <TattooDialog cliente={cliente as any} />
      </CardHeader>

      <CardContent>
        {tatuajes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay tatuajes registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {tatuajes.map((tatuaje) => (
              <div key={tatuaje.id} className="rounded-lg border p-4">
                <h3 className="font-semibold">{tatuaje.nombre}</h3>

                <div className="mt-2 space-y-1 text-sm">
                  <p>
                    <strong>Estilo:</strong> {tatuaje.estilo || "-"}
                  </p>

                  <p>
                    <strong>Zona:</strong> {tatuaje.zona || "-"}
                  </p>

                  <p>
                    <strong>Precio:</strong>{" "}
                    {tatuaje.precio ? `$${tatuaje.precio}` : "-"}
                  </p>

                  <p>
                    <strong>Anticipo:</strong>{" "}
                    {tatuaje.anticipo ? `$${tatuaje.anticipo}` : "-"}
                  </p>

                  <p>
                    <strong>Estado:</strong> {estadoTexto(tatuaje.estado)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
