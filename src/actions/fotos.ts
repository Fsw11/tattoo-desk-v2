"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function crearFoto(data: {
  tatuajeId: number;
  url: string;
  descripcion?: string;
}) {
  try {
    await prisma.foto.create({
      data: {
        tatuajeId: data.tatuajeId,
        url: data.url,
        descripcion: data.descripcion,
      },
    });

    revalidatePath(`/tatuajes/${data.tatuajeId}`);

    return {
      success: true,
      message: "Foto agregada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible agregar la foto.",
    };
  }
}

export async function obtenerFotos(tatuajeId: number) {
  return prisma.foto.findMany({
    where: {
      tatuajeId,
    },

    orderBy: {
      creadoEn: "desc",
    },
  });
}

export async function eliminarFoto(id: number, tatuajeId: number) {
  try {
    await prisma.foto.delete({
      where: {
        id,
      },
    });

    revalidatePath(`/tatuajes/${tatuajeId}`);

    return {
      success: true,
      message: "Foto eliminada correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible eliminar la foto.",
    };
  }
}
