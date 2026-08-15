"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { clienteSchema } from "@/lib/validations/cliente";

export async function crearCliente(data: unknown) {
  const result = clienteSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      message: "Verifica los datos del formulario.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const cliente = result.data;

  const existe = await prisma.cliente.findUnique({
    where: {
      telefono: cliente.telefono,
    },
  });

  if (existe) {
    return {
      success: false,
      message: "Ya existe un cliente con ese teléfono.",
    };
  }

  await prisma.cliente.create({
    data: cliente,
  });

  revalidatePath("/clientes");

  return {
    success: true,
    message: "Cliente creado correctamente.",
  };
}

export async function editarCliente(id: number, data: unknown) {
  const result = clienteSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      message: "Verifica los datos del formulario.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const cliente = result.data;

  const existe = await prisma.cliente.findFirst({
    where: {
      telefono: cliente.telefono,
      NOT: {
        id,
      },
    },
  });

  if (existe) {
    return {
      success: false,
      message: "Ya existe otro cliente con ese teléfono.",
    };
  }

  await prisma.cliente.update({
    where: {
      id,
    },
    data: cliente,
  });

  revalidatePath("/clientes");

  return {
    success: true,
    message: "Cliente actualizado correctamente.",
  };
}

export async function eliminarCliente(id: number) {
  try {
    await prisma.cliente.delete({
      where: {
        id,
      },
    });

    revalidatePath("/clientes");

    return {
      success: true,
      message: "Cliente eliminado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "No fue posible eliminar el cliente.",
    };
  }
}

export async function obtenerClientes() {
  return prisma.cliente.findMany({
    orderBy: {
      creadoEn: "desc",
    },
  });
}
