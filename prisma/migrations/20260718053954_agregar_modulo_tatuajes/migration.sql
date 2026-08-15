-- CreateTable
CREATE TABLE "Tatuaje" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "estilo" TEXT,
    "zona" TEXT,
    "precio" REAL,
    "anticipo" REAL DEFAULT 0,
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" DATETIME NOT NULL,
    "clienteId" INTEGER NOT NULL,
    CONSTRAINT "Tatuaje_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Pago" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "monto" REAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "fecha" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notas" TEXT,
    "tatuajeId" INTEGER NOT NULL,
    CONSTRAINT "Pago_tatuajeId_fkey" FOREIGN KEY ("tatuajeId") REFERENCES "Tatuaje" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Foto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "url" TEXT NOT NULL,
    "descripcion" TEXT,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tatuajeId" INTEGER NOT NULL,
    CONSTRAINT "Foto_tatuajeId_fkey" FOREIGN KEY ("tatuajeId") REFERENCES "Tatuaje" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Cita" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fecha" DATETIME NOT NULL,
    "duracion" INTEGER NOT NULL DEFAULT 120,
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "motivo" TEXT,
    "notas" TEXT,
    "precio" REAL,
    "anticipo" REAL,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" DATETIME NOT NULL,
    "clienteId" INTEGER NOT NULL,
    "tatuajeId" INTEGER,
    CONSTRAINT "Cita_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Cita_tatuajeId_fkey" FOREIGN KEY ("tatuajeId") REFERENCES "Tatuaje" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Cita" ("actualizadoEn", "anticipo", "clienteId", "creadoEn", "duracion", "estado", "fecha", "id", "motivo", "notas", "precio") SELECT "actualizadoEn", "anticipo", "clienteId", "creadoEn", "duracion", "estado", "fecha", "id", "motivo", "notas", "precio" FROM "Cita";
DROP TABLE "Cita";
ALTER TABLE "new_Cita" RENAME TO "Cita";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
