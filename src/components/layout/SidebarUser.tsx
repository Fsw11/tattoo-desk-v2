"use client";

import { LogoutButton } from "@/components/auth/LogoutButton";

type Props = {
  usuario: {
    nombre: string;
    rol: string;
  } | null;
};

export function SidebarUser({ usuario }: Props) {
  if (!usuario) return null;

  return (
    <div className="border-t p-4 space-y-3">
      <div>
        <p className="font-medium">{usuario.nombre}</p>

        <p className="text-xs text-muted-foreground">{usuario.rol}</p>
      </div>

      <LogoutButton />
    </div>
  );
}
