import { RequireRole } from "@/components/auth/RequireRole";

export default function FinanzasPage() {
  return (
    <RequireRole ruta="/finanzas">
      <div>
        <h1 className="text-3xl font-bold">Finanzas</h1>

        <p className="text-muted-foreground">Control financiero.</p>
      </div>
    </RequireRole>
  );
}
