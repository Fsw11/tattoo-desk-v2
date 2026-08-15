import { RequireRole } from "@/components/auth/RequireRole";

import { obtenerUsuarios } from "@/actions/usuarios";

import { UserForm } from "@/components/usuarios/UserForm";
import { UserList } from "@/components/usuarios/UserList";

export default async function UsuariosPage() {
  const usuarios = await obtenerUsuarios();

  return (
    <RequireRole ruta="/usuarios">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Usuarios</h1>

          <p className="text-muted-foreground">
            Administración de usuarios del sistema.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border p-6">
            <h2 className="mb-4 text-xl font-bold">Crear usuario</h2>

            <UserForm />
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="mb-4 text-xl font-bold">Usuarios registrados</h2>

            <UserList usuarios={usuarios} />
          </div>
        </div>
      </div>
    </RequireRole>
  );
}
