"use client";

import { ColumnDef } from "@tanstack/react-table";

export type Cliente = {
  id: number;
  nombre: string;
  telefono: string;
  email: string | null;
  instagram: string | null;
  direccion: string | null;
  alergias: string | null;
  enfermedades: string | null;
  notas: string | null;
  creadoEn: Date;
};

export const clienteColumns: ColumnDef<Cliente>[] = [
  {
    accessorKey: "nombre",
    header: "Nombre",
  },
  {
    accessorKey: "telefono",
    header: "Teléfono",
  },
  {
    accessorKey: "email",
    header: "Correo",
    cell: ({ row }) => row.original.email ?? "-",
  },
  {
    accessorKey: "creadoEn",
    header: "Fecha de registro",
    cell: ({ row }) =>
      new Date(row.original.creadoEn).toLocaleDateString("es-MX"),
  },
];
