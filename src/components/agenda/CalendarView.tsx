"use client";

import { useState } from "react";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import esLocale from "@fullcalendar/core/locales/es";

import { moverCita } from "@/actions/citas";

import type { Cita } from "@/types/cita";
import type { Cliente } from "@/types/cliente";

import { AppointmentDetailDialog } from "./AppointmentDetailDialog";

type CalendarViewProps = {
  citas: Cita[];
  clientes: Cliente[];
};

function colorEstado(estado: Cita["estado"]) {
  switch (estado) {
    case "CONFIRMADA":
      return "#22c55e";

    case "FINALIZADA":
      return "#3b82f6";

    case "CANCELADA":
      return "#ef4444";

    default:
      return "#f59e0b";
  }
}

export function CalendarView({ citas, clientes }: CalendarViewProps) {
  const [citaSeleccionada, setCitaSeleccionada] = useState<Cita | null>(null);

  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-xl border bg-background p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          locale={esLocale}
          initialView="dayGridMonth"
          editable
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          buttonText={{
            today: "Hoy",
            month: "Mes",
            week: "Semana",
            day: "Día",
          }}
          height="auto"
          events={citas.map((cita) => ({
            id: String(cita.id),
            title: `${cita.cliente.nombre}${
              cita.motivo ? ` - ${cita.motivo}` : ""
            }`,
            start: cita.fecha,
            backgroundColor: colorEstado(cita.estado),
            borderColor: colorEstado(cita.estado),
          }))}
          eventDrop={async (info) => {
            const citaId = Number(info.event.id);

            const nuevaFecha = info.event.start;

            if (!nuevaFecha) {
              info.revert();
              return;
            }

            const result = await moverCita(citaId, nuevaFecha);

            if (!result.success) {
              info.revert();
            }
          }}
          eventClick={(info) => {
            const cita = citas.find(
              (item) => String(item.id) === info.event.id,
            );

            if (!cita) return;

            setCitaSeleccionada(cita);
            setOpen(true);
          }}
        />
      </div>

      <AppointmentDetailDialog
        cita={citaSeleccionada}
        clientes={clientes}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
