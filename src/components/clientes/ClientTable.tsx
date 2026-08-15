"use client";

import Link from "next/link";
import { useState } from "react";
import type { Cliente } from "@/types/cliente";
import { Calendar, MoreHorizontal, Pencil, Trash2, User } from "lucide-react";

import { ClientDialog } from "./ClientDialog";
import { DeleteClientDialog } from "./DeleteClientDialog";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ClientTableProps = {
  clientes: Cliente[];
};

export function ClientTable({ clientes }: ClientTableProps) {
  const [clienteEditar, setClienteEditar] = useState<Cliente | null>(null);
  const [clienteEliminar, setClienteEliminar] = useState<Cliente | null>(null);

  return (
    <>
      <div className="rounded-xl border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead>Correo</TableHead>
              <TableHead>Fecha de registro</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {clientes.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-muted-foreground"
                >
                  No hay clientes registrados.
                </TableCell>
              </TableRow>
            ) : (
              clientes.map((cliente) => (
                <TableRow key={cliente.id}>
                  <TableCell className="font-medium">
                    {cliente.nombre}
                  </TableCell>

                  <TableCell>{cliente.telefono}</TableCell>

                  <TableCell>{cliente.email ?? "-"}</TableCell>

                  <TableCell>
                    {new Date(cliente.creadoEn).toLocaleDateString("es-MX")}
                  </TableCell>

                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-5 w-5" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/clientes/${cliente.id}`}>
                            <User className="mr-2 h-4 w-4" />
                            <span>Ver perfil</span>
                          </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                          <Calendar className="mr-2 h-4 w-4" />
                          Agendar cita
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => setClienteEditar(cliente)}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className="text-red-600 focus:text-red-600"
                          onClick={() => setClienteEliminar(cliente)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {clienteEditar && (
        <ClientDialog
          cliente={clienteEditar}
          onClose={() => setClienteEditar(null)}
        />
      )}

      {clienteEliminar && (
        <DeleteClientDialog
          cliente={clienteEliminar}
          open={true}
          onOpenChange={(open) => {
            if (!open) {
              setClienteEliminar(null);
            }
          }}
          onDeleted={() => setClienteEliminar(null)}
        />
      )}
    </>
  );
}
