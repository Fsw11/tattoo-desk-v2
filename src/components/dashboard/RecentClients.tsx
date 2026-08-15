import { Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  clientes: {
    id: number;
    nombre: string;
    telefono: string;
    creadoEn: Date;
  }[];
};

export function RecentClients({ clientes }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Clientes recientes
        </CardTitle>
      </CardHeader>

      <CardContent>
        {clientes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay clientes registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {clientes.map((cliente) => (
              <div
                key={cliente.id}
                className="flex items-center justify-between border-b pb-3 last:border-0"
              >
                <div>
                  <p className="font-medium">{cliente.nombre}</p>

                  <p className="text-sm text-muted-foreground">
                    {cliente.telefono}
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
