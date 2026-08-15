"use client";

import { Search } from "lucide-react";

import { ClientDialog } from "./ClientDialog";

import { Input } from "@/components/ui/input";

type ClientToolbarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ClientToolbar({ value, onChange }: ClientToolbarProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          className="pl-10"
          placeholder="Buscar cliente..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>

      <ClientDialog />
    </div>
  );
}
