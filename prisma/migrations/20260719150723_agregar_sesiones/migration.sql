-- CreateTable
CREATE TABLE "SesionTatuaje" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fecha" DATETIME NOT NULL,
    "horas" REAL,
    "notas" TEXT,
    "precio" REAL,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tatuajeId" INTEGER NOT NULL,
    CONSTRAINT "SesionTatuaje_tatuajeId_fkey" FOREIGN KEY ("tatuajeId") REFERENCES "Tatuaje" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
