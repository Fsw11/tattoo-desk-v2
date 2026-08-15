import {
  obtenerClientesRecientes,
  obtenerEstadisticasDashboard,
  obtenerIngresosMensuales,
  obtenerPagosRecientes,
  obtenerProximasCitas,
} from "@/actions/dashboard";

import { StatsCards } from "@/components/dashboard/StatsCards";
import { UpcomingAppointments } from "@/components/dashboard/UpcomingAppointments";
import { RecentClients } from "@/components/dashboard/RecentClients";
import { RevenueSummary } from "@/components/dashboard/RevenueSummary";
import { RevenueChart } from "@/components/dashboard/RevenueChart";

export default async function DashboardPage() {
  const [datos, citas, clientes, pagos, ingresosMensuales] = await Promise.all([
    obtenerEstadisticasDashboard(),
    obtenerProximasCitas(),
    obtenerClientesRecientes(),
    obtenerPagosRecientes(),
    obtenerIngresosMensuales(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <p className="text-muted-foreground">Resumen general del estudio.</p>
      </div>

      <StatsCards datos={datos} />

      <div className="grid gap-6 lg:grid-cols-2">
        <UpcomingAppointments citas={citas} />

        <RecentClients clientes={clientes} />
      </div>

      <RevenueSummary pagos={pagos} />

      <RevenueChart datos={ingresosMensuales} />
    </div>
  );
}
