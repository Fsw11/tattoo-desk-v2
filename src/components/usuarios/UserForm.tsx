"use client";

import { useState } from "react";
import { toast } from "sonner";

import { crearUsuario } from "@/actions/usuarios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UserForm() {
  const [nombre, setNombre] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [rol, setRol] = useState<"ADMIN" | "TATUADOR" | "RECEPCION">(
    "RECEPCION",
  );

  const [loading, setLoading] = useState(false);

  async function guardar() {
    if (!nombre || !email || !password) {
      toast.error("Completa todos los campos.");

      return;
    }

    setLoading(true);

    const result = await crearUsuario({
      nombre,

      email,

      password,

      rol,
    });

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    setNombre("");

    setEmail("");

    setPassword("");

    setRol("RECEPCION");
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Nombre</Label>

        <Input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del usuario"
        />
      </div>

      <div>
        <Label>Correo</Label>

        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div>
        <Label>Contraseña</Label>

        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="********"
        />
      </div>

      <div>
        <Label>Rol</Label>

        <select
          className="w-full rounded-md border p-2"
          value={rol}
          onChange={(e) =>
            setRol(e.target.value as "ADMIN" | "TATUADOR" | "RECEPCION")
          }
        >
          <option value="ADMIN">Administrador</option>

          <option value="TATUADOR">Tatuador</option>

          <option value="RECEPCION">Recepción</option>
        </select>
      </div>

      <Button className="w-full" disabled={loading} onClick={guardar}>
        {loading ? "Guardando..." : "Crear usuario"}
      </Button>
    </div>
  );
}
