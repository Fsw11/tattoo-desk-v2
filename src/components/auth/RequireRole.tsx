import { redirect } from "next/navigation";

import { obtenerSesion } from "@/lib/session";

import { tienePermiso, Rol } from "@/lib/permisos";

type Props = {
  ruta: string;

  children: React.ReactNode;
};

export async function RequireRole({ ruta, children }: Props) {
  const usuario = await obtenerSesion();

  if (!usuario) {
    redirect("/login");
  }

  const permitido = tienePermiso(usuario.rol as Rol, ruta);

  if (!permitido) {
    redirect("/");
  }

  return <>{children}</>;
}
