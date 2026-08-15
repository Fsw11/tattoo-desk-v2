"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function crearSesion(data: {
  tatuajeId: number;
  fecha: Date;
  horas?: number;
  notas?: string;
  precio?: number;
}) {
  try {
    await prisma.sesionTatuaje.create({
      data: {
        tatuajeId: data.tatuajeId,
        fecha: data.fecha,
        horas: data.horas,
        notas: data.notas,
        precio: data.precio,
      },
    });

    revalidatePath(`/tatuajes/${data.tatuajeId}`);

    return {
      success: true,
      message: "Sesión creada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible crear la sesión.",
    };
  }
}

export async function obtenerSesiones(tatuajeId: number) {
  return prisma.sesionTatuaje.findMany({
    where: {
      tatuajeId,
    },

    orderBy: {
      fecha: "asc",
    },
  });
}

export async function eliminarSesion(id: number, tatuajeId: number) {
  try {
    await prisma.sesionTatuaje.delete({
      where: {
        id,
      },
    });

    revalidatePath(`/tatuajes/${tatuajeId}`);

    return {
      success: true,
      message: "Sesión eliminada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible eliminar la sesión.",
    };
  }
}
