import { ReactNode } from "react";

import { AppSidebar } from "@/components/layout/AppSidebar";

import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

import { obtenerSesion } from "@/lib/session";

interface Props {
  children: ReactNode;
}

export default async function DashboardLayout({ children }: Props) {
  const usuario = await obtenerSesion();

  return (
    <>
      <AppSidebar usuario={usuario} />

      <SidebarInset>
        <header className="flex h-16 items-center border-b px-6">
          <SidebarTrigger />

          <h1 className="ml-4 text-xl font-semibold">Tattoo Desk</h1>
        </header>

        <main className="p-6">{children}</main>
      </SidebarInset>
    </>
  );
}
