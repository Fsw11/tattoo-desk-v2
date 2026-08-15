"use client";

import { toast } from "sonner";

import { eliminarSesion } from "@/actions/sesiones";

import { Button } from "@/components/ui/button";

import { SessionDialog } from "./SessionDialog";

type Sesion = {
  id: number;
  fecha: Date;
  horas: number | null;
  notas: string | null;
  precio: number | null;
};

type Props = {
  tatuajeId: number;
  sesiones: Sesion[];
};

function formatoFecha(fecha: Date) {
  return new Date(fecha).toLocaleString("es-MX");
}

export function SessionList({ tatuajeId, sesiones }: Props) {
  async function borrar(id: number) {
    const confirmar = confirm("¿Eliminar esta sesión?");

    if (!confirmar) return;

    const result = await eliminarSesion(id, tatuajeId);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Sesiones</h2>

          <p className="text-sm text-muted-foreground">
            Historial de trabajo realizado.
          </p>
        </div>

        <SessionDialog tatuajeId={tatuajeId} />
      </div>

      {sesiones.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No hay sesiones registradas.
        </div>
      ) : (
        <div className="space-y-4">
          {sesiones.map((sesion) => (
            <div key={sesion.id} className="rounded-xl border p-4 space-y-2">
              <p>
                <strong>Fecha:</strong> {formatoFecha(sesion.fecha)}
              </p>

              <p>
                <strong>Horas:</strong>{" "}
                {sesion.horas ? `${sesion.horas} hrs` : "-"}
              </p>

              <p>
                <strong>Precio:</strong>{" "}
                {sesion.precio ? `$${sesion.precio}` : "-"}
              </p>

              <p>
                <strong>Notas:</strong> {sesion.notas || "-"}
              </p>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => borrar(sesion.id)}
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
