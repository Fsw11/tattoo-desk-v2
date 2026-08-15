import { RequireRole } from "@/components/auth/RequireRole";

export default function ConfiguracionPage() {
  return (
    <RequireRole ruta="/configuracion">
      <div>
        <h1 className="text-3xl font-bold">Configuración</h1>

        <p className="text-muted-foreground">Configuración del sistema.</p>
      </div>
    </RequireRole>
  );
}
