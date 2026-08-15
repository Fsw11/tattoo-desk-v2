"use client";

import Link from "next/link";

import { SidebarUser } from "@/components/layout/SidebarUser";

import {
  Calendar,
  CreditCard,
  Home,
  Settings,
  Users,
  Palette,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuBase = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
    roles: ["ADMIN", "TATUADOR", "RECEPCION"],
  },

  {
    title: "Clientes",
    url: "/clientes",
    icon: Users,
    roles: ["ADMIN", "TATUADOR", "RECEPCION"],
  },

  {
    title: "Agenda",
    url: "/agenda",
    icon: Calendar,
    roles: ["ADMIN", "TATUADOR", "RECEPCION"],
  },

  {
    title: "Tatuajes",
    url: "/tatuajes",
    icon: Palette,
    roles: ["ADMIN", "TATUADOR"],
  },

  {
    title: "Finanzas",
    url: "/finanzas",
    icon: CreditCard,
    roles: ["ADMIN", "RECEPCION"],
  },

  {
    title: "Configuración",
    url: "/configuracion",
    icon: Settings,
    roles: ["ADMIN"],
  },

  {
    title: "Usuarios",
    url: "/usuarios",
    icon: Users,
    roles: ["ADMIN"],
  },
];

type Props = {
  usuario: {
    nombre: string;
    rol: string;
  } | null;
};

export function AppSidebar({ usuario }: Props) {
  const menu = menuBase.filter(
    (item) => usuario && item.roles.includes(usuario.rol),
  );

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
            TD
          </div>

          <div>
            <h2 className="text-lg font-bold">Tattoo Desk</h2>

            <p className="text-xs text-muted-foreground">Studio Manager</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menú</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {menu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />

                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarUser usuario={usuario} />
    </Sidebar>
  );
}
