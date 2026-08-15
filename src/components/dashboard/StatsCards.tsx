import { CalendarDays, DollarSign, Users, Palette, Wallet } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  datos: {
    clientes: number;
    citasHoy: number;
    tatuajesActivos: number;
    ingresos: number;
    pendiente: number;
  };
};

export function StatsCards({ datos }: Props) {
  const stats = [
    {
      title: "Clientes",
      value: datos.clientes.toString(),
      icon: Users,
    },

    {
      title: "Citas Hoy",
      value: datos.citasHoy.toString(),
      icon: CalendarDays,
    },

    {
      title: "Tatuajes Activos",
      value: datos.tatuajesActivos.toString(),
      icon: Palette,
    },

    {
      title: "Ingresos",
      value: `$${datos.ingresos.toLocaleString()}`,
      icon: DollarSign,
    },

    {
      title: "Pendiente Cobrar",
      value: `$${datos.pendiente.toLocaleString()}`,
      icon: Wallet,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>

              <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
