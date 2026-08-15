"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { iniciarSesion } from "@/actions/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function entrar() {
    if (!email || !password) {
      toast.error("Completa correo y contraseña.");

      return;
    }

    setLoading(true);

    const result = await iniciarSesion(email, password);

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success("Bienvenido al sistema.");

    router.push("/");

    router.refresh();
  }

  return (
    <div className="space-y-5">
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

      <Button className="w-full" disabled={loading} onClick={entrar}>
        {loading ? "Ingresando..." : "Iniciar sesión"}
      </Button>
    </div>
  );
}
