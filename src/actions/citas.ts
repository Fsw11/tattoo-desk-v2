"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function crearCita(data: {
  clienteId: number;
  fecha: Date;
  duracion?: number;
  motivo?: string;
  notas?: string;
}) {
  try {
    await prisma.cita.create({
      data: {
        clienteId: data.clienteId,
        fecha: data.fecha,
        duracion: data.duracion ?? 120,
        motivo: data.motivo,
        notas: data.notas,
      },
    });

    revalidatePath("/agenda");

    return {
      success: true,
      message: "Cita creada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible crear la cita.",
    };
  }
}

export async function obtenerCitas() {
  return prisma.cita.findMany({
    include: {
      cliente: true,
    },
    orderBy: {
      fecha: "asc",
    },
  });
}

export async function cambiarEstadoCita(
  id: number,
  estado: "PENDIENTE" | "CONFIRMADA" | "FINALIZADA" | "CANCELADA",
) {
  try {
    await prisma.cita.update({
      where: {
        id,
      },
      data: {
        estado,
      },
    });

    revalidatePath("/agenda");

    return {
      success: true,
      message: "Estado actualizado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible actualizar el estado.",
    };
  }
}

export async function editarCita(
  id: number,
  data: {
    clienteId: number;
    fecha: Date;
    duracion?: number;
    motivo?: string;
    notas?: string;
  },
) {
  try {
    await prisma.cita.update({
      where: {
        id,
      },
      data: {
        clienteId: data.clienteId,
        fecha: data.fecha,
        duracion: data.duracion ?? 120,
        motivo: data.motivo,
        notas: data.notas,
      },
    });

    revalidatePath("/agenda");

    return {
      success: true,
      message: "Cita actualizada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible actualizar la cita.",
    };
  }
}
export async function moverCita(id: number, nuevaFecha: Date) {
  try {
    await prisma.cita.update({
      where: {
        id,
      },
      data: {
        fecha: nuevaFecha,
      },
    });

    revalidatePath("/agenda");

    return {
      success: true,
      message: "Cita reprogramada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible mover la cita.",
    };
  }
}
