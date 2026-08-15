import type { Cliente } from "./cliente";

export type EstadoCita =
  | "PENDIENTE"
  | "CONFIRMADA"
  | "FINALIZADA"
  | "CANCELADA";

export type Cita = {
  id: number;
  fecha: Date;
  duracion: number;
  motivo: string | null;
  notas: string | null;
  estado: EstadoCita;
  clienteId: number;

  cliente: Pick<Cliente, "nombre" | "telefono">;
};
