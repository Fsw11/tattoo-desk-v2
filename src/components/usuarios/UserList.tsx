"use client";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { eliminarUsuario } from "@/actions/usuarios";

import { Button } from "@/components/ui/button";

type Usuario = {
  id: number;

  nombre: string;

  email: string;

  rol: string;

  creadoEn: Date;
};

type Props = {
  usuarios: Usuario[];

  onChange?: () => void;
};

function rolTexto(rol: string) {
  switch (rol) {
    case "ADMIN":
      return "Administrador";

    case "TATUADOR":
      return "Tatuador";

    case "RECEPCION":
      return "Recepción";

    default:
      return rol;
  }
}

export function UserList({ usuarios, onChange }: Props) {
  async function eliminar(id: number) {
    const confirmar = confirm("¿Eliminar este usuario?");

    if (!confirmar) {
      return;
    }

    const result = await eliminarUsuario(id);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    onChange?.();
  }

  return (
    <div className="space-y-4">
      {usuarios.length === 0 ? (
        <div className="rounded-lg border border-dashed p-6 text-center text-muted-foreground">
          No hay usuarios registrados.
        </div>
      ) : (
        usuarios.map((usuario) => (
          <div
            key={usuario.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{usuario.nombre}</p>

              <p className="text-sm text-muted-foreground">{usuario.email}</p>

              <p className="text-xs text-muted-foreground">
                {rolTexto(usuario.rol)}
              </p>
            </div>

            <Button
              variant="destructive"
              size="icon"
              onClick={() => eliminar(usuario.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))
      )}
    </div>
  );
}
