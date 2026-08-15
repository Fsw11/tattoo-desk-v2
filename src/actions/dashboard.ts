"use server";

import { prisma } from "@/lib/prisma";

export async function obtenerEstadisticasDashboard() {
  const clientes = await prisma.cliente.count();

  const tatuajesActivos = await prisma.tatuaje.count({
    where: {
      estado: {
        in: ["PENDIENTE", "EN_PROCESO", "PAUSADO"],
      },
    },
  });

  const hoy = new Date();

  const inicioDia = new Date(
    hoy.getFullYear(),

    hoy.getMonth(),

    hoy.getDate(),
  );

  const finDia = new Date(
    hoy.getFullYear(),

    hoy.getMonth(),

    hoy.getDate(),

    23,

    59,

    59,
  );

  const citasHoy = await prisma.cita.count({
    where: {
      fecha: {
        gte: inicioDia,

        lte: finDia,
      },
    },
  });

  const pagos = await prisma.pago.aggregate({
    _sum: {
      monto: true,
    },
  });

  const ingresos = pagos._sum.monto ?? 0;

  const tatuajes = await prisma.tatuaje.findMany({
    select: {
      precio: true,

      pagos: {
        select: {
          monto: true,
        },
      },
    },
  });

  const pendiente = tatuajes.reduce(
    (total, tatuaje) => {
      const pagado = tatuaje.pagos.reduce(
        (suma, pago) => suma + pago.monto,

        0,
      );

      return total + ((tatuaje.precio ?? 0) - pagado);
    },

    0,
  );

  return {
    clientes,

    citasHoy,

    tatuajesActivos,

    ingresos,

    pendiente,
  };
}

export async function obtenerProximasCitas() {
  const ahora = new Date();

  return await prisma.cita.findMany({
    where: {
      fecha: {
        gte: ahora,
      },
    },

    include: {
      cliente: {
        select: {
          nombre: true,
        },
      },
    },

    orderBy: {
      fecha: "asc",
    },

    take: 5,
  });
}

export async function obtenerClientesRecientes() {
  return await prisma.cliente.findMany({
    orderBy: {
      creadoEn: "desc",
    },
    take: 5,
    select: {
      id: true,
      nombre: true,
      telefono: true,
      creadoEn: true,
    },
  });
}

export async function obtenerPagosRecientes() {
  return await prisma.pago.findMany({
    orderBy: {
      fecha: "desc",
    },

    take: 5,

    include: {
      tatuaje: {
        select: {
          nombre: true,
          cliente: {
            select: {
              nombre: true,
            },
          },
        },
      },
    },
  });
}

export async function obtenerIngresosMensuales() {
  const pagos = await prisma.pago.findMany({
    select: {
      monto: true,
      fecha: true,
    },
  });

  const meses = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ];

  const ingresos = meses.map((mes, index) => {
    const total = pagos
      .filter((pago) => pago.fecha.getMonth() === index)
      .reduce((suma, pago) => suma + pago.monto, 0);

    return {
      mes,
      total,
    };
  });

  return ingresos;
}
