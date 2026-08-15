"use client";

import { useMemo, useState } from "react";

import { ClientTable } from "./ClientTable";
import { ClientToolbar } from "./ClientToolbar";
import type { Cliente } from "@/types/cliente";

type Props = {
  clientes: Cliente[];
};

export function ClientesView({ clientes }: Props) {
  const [search, setSearch] = useState("");

  const clientesFiltrados = useMemo(() => {
    const texto = search.toLowerCase();

    return clientes.filter(
      (cliente) =>
        cliente.nombre.toLowerCase().includes(texto) ||
        cliente.telefono.includes(texto),
    );
  }, [clientes, search]);

  return (
    <>
      <ClientToolbar value={search} onChange={setSearch} />

      <ClientTable clientes={clientesFiltrados} />
    </>
  );
}
