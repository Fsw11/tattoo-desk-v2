"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

type CrearTatuajeInput = {
  nombre: string;
  descripcion?: string;
  estilo?: string;
  zona?: string;
  precio?: number;
  anticipo?: number;
  clienteId: number;
};

export async function crearTatuaje(data: CrearTatuajeInput) {
  try {
    await prisma.tatuaje.create({
      data: {
        nombre: data.nombre,

        descripcion: data.descripcion || null,

        estilo: data.estilo || null,

        zona: data.zona || null,

        precio: data.precio ?? null,

        anticipo: data.anticipo ?? 0,

        clienteId: data.clienteId,
      },
    });

    revalidatePath("/clientes");

    revalidatePath("/tatuajes");

    return {
      success: true,

      message: "Tatuaje creado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,

      message: "No fue posible crear el tatuaje.",
    };
  }
}

export async function editarTatuaje(
  id: number,

  data: {
    nombre: string;

    descripcion?: string;

    estilo?: string;

    zona?: string;

    precio?: number;

    anticipo?: number;

    estado: "PENDIENTE" | "EN_PROCESO" | "PAUSADO" | "TERMINADO" | "CANCELADO";
  },
) {
  try {
    await prisma.tatuaje.update({
      where: {
        id,
      },

      data: {
        nombre: data.nombre,

        descripcion: data.descripcion || null,

        estilo: data.estilo || null,

        zona: data.zona || null,

        precio: data.precio ?? null,

        anticipo: data.anticipo ?? 0,

        estado: data.estado,
      },
    });

    revalidatePath("/tatuajes");

    revalidatePath(`/tatuajes/${id}`);

    return {
      success: true,

      message: "Tatuaje actualizado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,

      message: "No fue posible actualizar el tatuaje.",
    };
  }
}

export async function obtenerTatuajes() {
  return await prisma.tatuaje.findMany({
    include: {
      cliente: {
        select: {
          id: true,

          nombre: true,

          telefono: true,

          email: true,
        },
      },

      pagos: {
        select: {
          monto: true,
        },
      },

      sesiones: {
        select: {
          id: true,
        },
      },
    },

    orderBy: {
      creadoEn: "desc",
    },
  });
}

export async function eliminarTatuaje(id: number) {
  try {
    await prisma.tatuaje.delete({
      where: {
        id,
      },
    });

    revalidatePath("/tatuajes");

    return {
      success: true,
      message: "Tatuaje eliminado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible eliminar el tatuaje.",
    };
  }
}
