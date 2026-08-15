import { obtenerClientes } from "@/actions/clientes";
import { obtenerCitas } from "@/actions/citas";

import { AppointmentDialog } from "@/components/agenda/AppointmentDialog";
import { CalendarView } from "@/components/agenda/CalendarView";

export default async function AgendaPage() {
  const clientes = await obtenerClientes();
  const citas = await obtenerCitas();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agenda</h1>

          <p className="text-muted-foreground">
            Administra las citas del estudio.
          </p>
        </div>

        <AppointmentDialog clientes={clientes} />
      </div>

      <CalendarView citas={citas} clientes={clientes} />
    </div>
  );
}
