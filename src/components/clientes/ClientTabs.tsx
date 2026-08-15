"use client";

import type { Cliente } from "@/types/cliente";

import { TattooList } from "@/components/tatuajes/TattooList";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  cliente: Cliente & {
    tatuajes: {
      id: number;
      nombre: string;
      descripcion: string | null;
      estilo: string | null;
      zona: string | null;
      precio: number | null;
      anticipo: number | null;
      estado:
        | "PENDIENTE"
        | "EN_PROCESO"
        | "PAUSADO"
        | "TERMINADO"
        | "CANCELADO";
      clienteId: number;
    }[];
  };
};

export function ClientTabs({ cliente }: Props) {
  return (
    <Tabs defaultValue="informacion" className="space-y-6">
      <TabsList>
        <TabsTrigger value="informacion">Información</TabsTrigger>

        <TabsTrigger value="citas">Citas</TabsTrigger>

        <TabsTrigger value="tatuajes">Tatuajes</TabsTrigger>

        <TabsTrigger value="pagos">Pagos</TabsTrigger>

        <TabsTrigger value="fotos">Fotos</TabsTrigger>
      </TabsList>

      <TabsContent value="informacion">
        <div className="grid gap-4 md:grid-cols-2">
          <Card titulo="Nombre" valor={cliente.nombre} />

          <Card titulo="Teléfono" valor={cliente.telefono} />

          <Card titulo="Email" valor={cliente.email} />

          <Card titulo="Instagram" valor={cliente.instagram} />

          <Card titulo="Dirección" valor={cliente.direccion} />

          <Card titulo="Alergias" valor={cliente.alergias} />

          <Card titulo="Enfermedades" valor={cliente.enfermedades} />

          <Card titulo="Notas" valor={cliente.notas} />
        </div>
      </TabsContent>

      <TabsContent value="citas">
        <Placeholder titulo="Citas" />
      </TabsContent>

      <TabsContent value="tatuajes">
        <TattooList
          cliente={{
            id: cliente.id,
            nombre: cliente.nombre,
          }}
          tatuajes={cliente.tatuajes}
        />
      </TabsContent>

      <TabsContent value="pagos">
        <Placeholder titulo="Pagos" />
      </TabsContent>

      <TabsContent value="fotos">
        <Placeholder titulo="Fotos" />
      </TabsContent>
    </Tabs>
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

function Placeholder({ titulo }: { titulo: string }) {
  return (
    <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
      Módulo de {titulo} próximamente.
    </div>
  );
}
