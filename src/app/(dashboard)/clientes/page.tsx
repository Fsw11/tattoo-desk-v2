import { obtenerClientes } from "@/actions/clientes";
import { ClientesView } from "@/components/clientes/ClientesView";

export default async function ClientesPage() {
  const clientes = await obtenerClientes();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Clientes</h1>

        <p className="text-muted-foreground">
          Administra todos los clientes del estudio.
        </p>
      </div>

      <ClientesView clientes={clientes} />
    </div>
  );
}
