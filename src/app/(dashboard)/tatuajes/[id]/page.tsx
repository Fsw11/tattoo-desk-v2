import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";

import { SessionList } from "@/components/sesiones/SessionList";
import { PaymentList } from "@/components/pagos/PaymentList";
import { PhotoList } from "@/components/fotos/PhotoList";
import { TattooBalance } from "@/components/tatuajes/TattooBalance";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

function estadoTexto(estado: string) {
  switch (estado) {
    case "EN_PROCESO":
      return "En proceso";

    case "TERMINADO":
      return "Terminado";

    case "PAUSADO":
      return "Pausado";

    case "CANCELADO":
      return "Cancelado";

    default:
      return "Pendiente";
  }
}

export default async function TatuajeDetallePage({ params }: Props) {
  const { id } = await params;

  const tatuaje = await prisma.tatuaje.findUnique({
    where: {
      id: Number(id),
    },

    include: {
      cliente: true,
      pagos: true,
      fotos: true,
      citas: true,
      sesiones: true,
    },
  });

  if (!tatuaje) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-background p-6">
        <h1 className="text-3xl font-bold">{tatuaje.nombre}</h1>

        <p className="text-muted-foreground">Proyecto de tatuaje</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card titulo="Cliente" valor={tatuaje.cliente.nombre} />

        <Card titulo="Estado" valor={estadoTexto(tatuaje.estado)} />

        <Card titulo="Estilo" valor={tatuaje.estilo} />

        <Card titulo="Zona" valor={tatuaje.zona} />

        <Card
          titulo="Precio"
          valor={tatuaje.precio ? `$${tatuaje.precio}` : "-"}
        />

        <Card
          titulo="Anticipo"
          valor={tatuaje.anticipo ? `$${tatuaje.anticipo}` : "-"}
        />
      </div>

      <div className="rounded-xl border p-6">
        <h2 className="text-xl font-bold">Descripción</h2>

        <p className="mt-3 text-muted-foreground">
          {tatuaje.descripcion || "-"}
        </p>
      </div>

      <div className="rounded-xl border p-6">
        <TattooBalance precio={tatuaje.precio} pagos={tatuaje.pagos} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card titulo="Sesiones" valor={String(tatuaje.sesiones.length)} />

        <Card titulo="Pagos" valor={String(tatuaje.pagos.length)} />

        <Card titulo="Fotos" valor={String(tatuaje.fotos.length)} />
      </div>

      <div className="rounded-xl border p-6">
        <SessionList tatuajeId={tatuaje.id} sesiones={tatuaje.sesiones} />
      </div>

      <div className="rounded-xl border p-6">
        <PaymentList tatuajeId={tatuaje.id} pagos={tatuaje.pagos} />
      </div>

      <div className="rounded-xl border p-6">
        <PhotoList tatuajeId={tatuaje.id} fotos={tatuaje.fotos} />
      </div>
    </div>
  );
}

function Card({ titulo, valor }: { titulo: string; valor: string | null }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{titulo}</p>

      <p className="mt-2 font-medium">{valor || "-"}</p>
    </div>
  );
}
