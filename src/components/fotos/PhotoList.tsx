"use client";

import { toast } from "sonner";

import { eliminarFoto } from "@/actions/fotos";

import { Button } from "@/components/ui/button";

import { PhotoDialog } from "./PhotoDialog";

type Foto = {
  id: number;
  url: string;
  descripcion: string | null;
  creadoEn: Date;
};

type Props = {
  tatuajeId: number;
  fotos: Foto[];
};

function formatoFecha(fecha: Date) {
  return new Date(fecha).toLocaleDateString("es-MX");
}

export function PhotoList({ tatuajeId, fotos }: Props) {
  async function borrar(id: number) {
    const confirmar = confirm("¿Eliminar esta foto?");

    if (!confirmar) return;

    const result = await eliminarFoto(id, tatuajeId);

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
          <h2 className="text-xl font-semibold">Fotos</h2>

          <p className="text-sm text-muted-foreground">
            Evidencia del proceso del tatuaje.
          </p>
        </div>

        <PhotoDialog tatuajeId={tatuajeId} />
      </div>

      {fotos.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No hay fotos registradas.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {fotos.map((foto) => (
            <div key={foto.id} className="rounded-xl border overflow-hidden">
              <img
                src={foto.url}
                alt={foto.descripcion || "Foto tatuaje"}
                className="h-48 w-full object-cover"
              />

              <div className="p-4 space-y-2">
                <p className="text-sm">{foto.descripcion || "-"}</p>

                <p className="text-xs text-muted-foreground">
                  {formatoFecha(foto.creadoEn)}
                </p>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => borrar(foto.id)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
