type Tatuaje = {
  id: number;
  nombre: string;

  estado: "PENDIENTE" | "EN_PROCESO" | "PAUSADO" | "TERMINADO" | "CANCELADO";

  descripcion: string | null;
  estilo: string | null;
  zona: string | null;

  precio: number | null;
  anticipo: number | null;

  cliente: {
    id: number;
    nombre: string;
    telefono: string;
    email: string | null;
  };

  pagos: {
    monto: number;
  }[];

  sesiones: {
    id: number;
  }[];
};
