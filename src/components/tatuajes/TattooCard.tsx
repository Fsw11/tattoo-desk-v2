"use client";

import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { EditTattooDialog } from "./EditTattooDialog";
import { DeleteTattooDialog } from "./DeleteTattooDialog";

import type { Cliente } from "@/types/cliente";

type Props = {
  tatuaje: {
    id: number;

    nombre: string;

    estado: "PENDIENTE" | "EN_PROCESO" | "PAUSADO" | "TERMINADO" | "CANCELADO";

    descripcion: string | null;

    estilo: string | null;

    zona: string | null;

    precio: number | null;

    anticipo: number | null;

    cliente: {
      id: number;

      nombre: string;

      telefono?: string;

      email?: string | null;
    };

    pagos: {
      monto: number;
    }[];

    sesiones: {
      id: number;
    }[];
  };
};

function estadoBadge(estado: string) {
  switch (estado) {
    case "EN_PROCESO":
      return {
        texto: "En proceso",
        clase: "bg-blue-100 text-blue-700",
      };

    case "TERMINADO":
      return {
        texto: "Terminado",
        clase: "bg-green-100 text-green-700",
      };

    case "PAUSADO":
      return {
        texto: "Pausado",
        clase: "bg-yellow-100 text-yellow-700",
      };

    case "CANCELADO":
      return {
        texto: "Cancelado",
        clase: "bg-red-100 text-red-700",
      };

    default:
      return {
        texto: "Pendiente",
        clase: "bg-gray-100 text-gray-700",
      };
  }
}

export function TattooCard({ tatuaje }: Props) {
  const totalPagado = tatuaje.pagos.reduce(
    (total, pago) => total + pago.monto,

    0,
  );

  const saldo = (tatuaje.precio ?? 0) - totalPagado;

  const estado = estadoBadge(tatuaje.estado);

  const cliente = {
    ...tatuaje.cliente,

    telefono: tatuaje.cliente.telefono ?? "",

    email: tatuaje.cliente.email ?? null,

    fechaNacimiento: null,

    instagram: null,

    direccion: null,

    alergias: null,

    enfermedades: null,

    notas: null,

    creadoEn: new Date(),

    actualizadoEn: new Date(),
  } as Cliente;

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-xl">{tatuaje.nombre}</CardTitle>

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${estado.clase}`}
        >
          {estado.texto}
        </span>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <p className="text-sm text-muted-foreground">Cliente</p>

          <p className="font-medium">{tatuaje.cliente.nombre}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground">Precio</p>

            <p className="font-semibold">${tatuaje.precio ?? 0}</p>
          </div>

          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground">Pagado</p>

            <p className="font-semibold">${totalPagado}</p>
          </div>
        </div>

        <div className="rounded-lg border p-3">
          <p className="text-xs text-muted-foreground">Saldo pendiente</p>

          <p className="text-lg font-bold">${saldo}</p>
        </div>

        <p className="text-sm">
          <strong>Sesiones:</strong> {tatuaje.sesiones.length}
        </p>

        <div className="space-y-2">
          <Link href={`/tatuajes/${tatuaje.id}`}>
            <Button className="w-full">Ver detalle</Button>
          </Link>

          <EditTattooDialog cliente={cliente} tatuaje={tatuaje} />

          <DeleteTattooDialog tatuajeId={tatuaje.id} nombre={tatuaje.nombre} />
        </div>
      </CardContent>
    </Card>
  );
}
