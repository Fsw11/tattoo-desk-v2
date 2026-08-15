"use client";

import { useState } from "react";

import { TattooCard } from "./TattooCard";
import { TattooFilters } from "./TattooFilters";

type Tatuaje = {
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

    telefono: string;

    email: string | null;
  };

  pagos: {
    monto: number;
  }[];

  sesiones: {
    id: number;
  }[];
};

type Props = {
  tatuajes: Tatuaje[];
};

export function TattooGrid({ tatuajes }: Props) {
  const [busqueda, setBusqueda] = useState("");

  const [estado, setEstado] = useState("TODOS");

  const tatuajesFiltrados = tatuajes.filter((tatuaje) => {
    const texto = busqueda.toLowerCase();

    const coincideTexto =
      tatuaje.nombre.toLowerCase().includes(texto) ||
      tatuaje.cliente.nombre.toLowerCase().includes(texto);

    const coincideEstado = estado === "TODOS" || tatuaje.estado === estado;

    return coincideTexto && coincideEstado;
  });

  return (
    <div className="space-y-6">
      <TattooFilters
        onChange={(texto, nuevoEstado) => {
          setBusqueda(texto);

          setEstado(nuevoEstado);
        }}
      />

      {tatuajesFiltrados.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No se encontraron tatuajes.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tatuajesFiltrados.map((tatuaje) => (
            <TattooCard key={tatuaje.id} tatuaje={tatuaje} />
          ))}
        </div>
      )}
    </div>
  );
}
