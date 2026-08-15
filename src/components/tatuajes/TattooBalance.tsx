type Props = {
  precio: number | null;
  pagos: {
    monto: number;
  }[];
};

export function TattooBalance({ precio, pagos }: Props) {
  const totalPagado = pagos.reduce((total, pago) => total + pago.monto, 0);

  const saldo = (precio ?? 0) - totalPagado;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border p-4">
        <p className="text-sm text-muted-foreground">Precio total</p>

        <p className="mt-2 text-xl font-bold">${precio ?? 0}</p>
      </div>

      <div className="rounded-xl border p-4">
        <p className="text-sm text-muted-foreground">Total pagado</p>

        <p className="mt-2 text-xl font-bold">${totalPagado}</p>
      </div>

      <div className="rounded-xl border p-4">
        <p className="text-sm text-muted-foreground">Saldo pendiente</p>

        <p className="mt-2 text-xl font-bold">${saldo}</p>
      </div>
    </div>
  );
}
