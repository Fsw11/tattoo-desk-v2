"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { cerrarSesion } from "@/actions/auth";

import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();

  async function salir() {
    await cerrarSesion();

    toast.success("Sesión cerrada.");

    router.push("/login");

    router.refresh();
  }

  return (
    <Button variant="outline" className="w-full" onClick={salir}>
      Cerrar sesión
    </Button>
  );
}
