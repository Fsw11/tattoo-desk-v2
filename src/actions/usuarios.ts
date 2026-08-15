"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";

type CrearUsuarioInput = {
  nombre: string;

  email: string;

  password: string;

  rol: "ADMIN" | "TATUADOR" | "RECEPCION";
};

export async function crearUsuario(data: CrearUsuarioInput) {
  try {
    const existe = await prisma.usuario.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existe) {
      return {
        success: false,

        message: "El correo ya está registrado.",
      };
    }

    const passwordEncriptada = await bcrypt.hash(data.password, 10);

    await prisma.usuario.create({
      data: {
        nombre: data.nombre,

        email: data.email,

        password: passwordEncriptada,

        rol: data.rol,
      },
    });

    revalidatePath("/usuarios");

    return {
      success: true,

      message: "Usuario creado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,

      message: "No fue posible crear el usuario.",
    };
  }
}

export async function obtenerUsuarios() {
  return await prisma.usuario.findMany({
    orderBy: {
      creadoEn: "desc",
    },

    select: {
      id: true,

      nombre: true,

      email: true,

      rol: true,

      creadoEn: true,
    },
  });
}

export async function eliminarUsuario(id: number) {
  try {
    await prisma.usuario.delete({
      where: {
        id,
      },
    });

    revalidatePath("/usuarios");

    return {
      success: true,

      message: "Usuario eliminado correctamente.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,

      message: "No fue posible eliminar el usuario.",
    };
  }
}
