import { obtenerTatuajes } from "@/actions/tatuajes";

import { TattooGrid } from "@/components/tatuajes/TattooGrid";

export default async function TatuajesPage() {
  const tatuajes = await obtenerTatuajes();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tatuajes</h1>

        <p className="text-muted-foreground">
          Administración de proyectos del estudio.
        </p>
      </div>

      <TattooGrid tatuajes={tatuajes} />
    </div>
  );
}
