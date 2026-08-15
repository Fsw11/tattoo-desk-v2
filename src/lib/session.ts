import { cookies } from "next/headers";

const COOKIE_NAME = "tattoo_session";

export async function crearSesion(usuario: {
  id: number;
  nombre: string;
  rol: string;
}) {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, JSON.stringify(usuario), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function obtenerSesion() {
  const cookieStore = await cookies();

  const session = cookieStore.get(COOKIE_NAME);

  if (!session) {
    return null;
  }

  return JSON.parse(session.value);
}

export async function cerrarSesion() {
  const cookieStore = await cookies();

  cookieStore.delete(COOKIE_NAME);
}
