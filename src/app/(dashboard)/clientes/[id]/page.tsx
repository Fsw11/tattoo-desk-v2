import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { ClientTabs } from "@/components/clientes/ClientTabs";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ClientePage({ params }: Props) {
  const { id } = await params;

  const cliente = await prisma.cliente.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      tatuajes: true,
    },
  });

  if (!cliente) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-background p-6">
        <h1 className="text-3xl font-bold">{cliente.nombre}</h1>

        <p className="mt-2 text-muted-foreground">Expediente del cliente</p>
      </div>

      <ClientTabs cliente={cliente} />
    </div>
  );
}
