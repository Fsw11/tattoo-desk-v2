export type Rol = "ADMIN" | "TATUADOR" | "RECEPCION";

export function tienePermiso(rol: Rol, ruta: string) {
  if (rol === "ADMIN") {
    return true;
  }

  const permisos = {
    TATUADOR: ["/", "/clientes", "/agenda", "/tatuajes"],

    RECEPCION: ["/", "/clientes", "/agenda", "/finanzas"],
  };

  return permisos[rol].some((permitida) => ruta.startsWith(permitida));
}
