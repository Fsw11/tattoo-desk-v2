"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

import { crearSesion } from "@/lib/session";

export async function iniciarSesion(email: string, password: string) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: {
        email,
      },
    });

    if (!usuario) {
      return {
        success: false,
        message: "Usuario no encontrado.",
      };
    }

    const passwordCorrecta = await bcrypt.compare(password, usuario.password);

    if (!passwordCorrecta) {
      return {
        success: false,
        message: "Contraseña incorrecta.",
      };
    }

    await crearSesion({
      id: usuario.id,

      nombre: usuario.nombre,

      rol: usuario.rol,
    });

    return {
      success: true,

      usuario: {
        id: usuario.id,

        nombre: usuario.nombre,

        email: usuario.email,

        rol: usuario.rol,
      },
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,

      message: "Error al iniciar sesión.",
    };
  }
}

export async function cerrarSesion() {
  const { cerrarSesion: borrarSesion } = await import("@/lib/session");

  await borrarSesion();

  return {
    success: true,
    message: "Sesión cerrada correctamente.",
  };
}
