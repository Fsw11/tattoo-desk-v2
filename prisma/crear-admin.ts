import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: "./dev.db",
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const password = await bcrypt.hash("Admin123", 10);

  const usuario = await prisma.usuario.create({
    data: {
      nombre: "Administrador",

      email: "admin@tattoodesk.com",

      password,

      rol: "ADMIN",
    },
  });

  console.log("Usuario creado:", usuario.email);
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
