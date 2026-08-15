"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  onChange: (texto: string, estado: string) => void;
};

export function TattooFilters({ onChange }: Props) {
  const [texto, setTexto] = useState("");

  const [estado, setEstado] = useState("TODOS");

  function cambiarTexto(valor: string) {
    setTexto(valor);

    onChange(valor, estado);
  }

  function cambiarEstado(valor: string) {
    setEstado(valor);

    onChange(texto, valor);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input
        placeholder="Buscar tatuaje o cliente..."
        value={texto}
        onChange={(e) => cambiarTexto(e.target.value)}
      />

      <Select value={estado} onValueChange={cambiarEstado}>
        <SelectTrigger>
          <SelectValue placeholder="Estado" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="TODOS">Todos</SelectItem>

          <SelectItem value="PENDIENTE">Pendiente</SelectItem>

          <SelectItem value="EN_PROCESO">En proceso</SelectItem>

          <SelectItem value="PAUSADO">Pausado</SelectItem>

          <SelectItem value="TERMINADO">Terminado</SelectItem>

          <SelectItem value="CANCELADO">Cancelado</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
