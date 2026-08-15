import { CalendarDays } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  citas: {
    id: number;
    fecha: Date;
    cliente: {
      nombre: string;
    };
  }[];
};

export function UpcomingAppointments({ citas }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5" />
          Próximas citas
        </CardTitle>
      </CardHeader>

      <CardContent>
        {citas.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay citas próximas.
          </p>
        ) : (
          <div className="space-y-4">
            {citas.map((cita) => (
              <div
                key={cita.id}
                className="flex items-center justify-between border-b pb-3 last:border-0"
              >
                <div>
                  <p className="font-medium">{cita.cliente.nombre}</p>

                  <p className="text-sm text-muted-foreground">
                    {format(
                      cita.fecha,

                      "dd MMM yyyy • HH:mm",

                      {
                        locale: es,
                      },
                    )}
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
