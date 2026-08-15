"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function crearPago(data: {
  tatuajeId: number;
  monto: number;
  tipo: "ANTICIPO" | "ABONO" | "LIQUIDACION";
  notas?: string;
}) {
  try {
    await prisma.pago.create({
      data: {
        tatuajeId: data.tatuajeId,
        monto: data.monto,
        tipo: data.tipo,
        notas: data.notas,
      },
    });

    revalidatePath(`/tatuajes/${data.tatuajeId}`);

    return {
      success: true,
      message: "Pago registrado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible registrar el pago.",
    };
  }
}

export async function obtenerPagos(tatuajeId: number) {
  return prisma.pago.findMany({
    where: {
      tatuajeId,
    },

    orderBy: {
      fecha: "desc",
    },
  });
}

export async function eliminarPago(id: number, tatuajeId: number) {
  try {
    await prisma.pago.delete({
      where: {
        id,
      },
    });

    revalidatePath(`/tatuajes/${tatuajeId}`);

    return {
      success: true,
      message: "Pago eliminado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible eliminar el pago.",
    };
  }
}
