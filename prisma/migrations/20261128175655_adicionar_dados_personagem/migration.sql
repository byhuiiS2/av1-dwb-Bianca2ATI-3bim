/*
  Warnings:

  - You are about to drop the column `animal` on the `personagens` table. All the data in the column will be lost.
  - Added the required column `cor` to the `personagens` table without a default value. This is not possible if the table is not empty.
  - Added the required column `especie` to the `personagens` table without a default value. This is not possible if the table is not empty.
  - Added the required column `personalidade` to the `personagens` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_personagens" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "especie" TEXT NOT NULL,
    "personalidade" TEXT NOT NULL,
    "cor" TEXT NOT NULL
);
INSERT INTO "new_personagens" ("id", "nome") SELECT "id", "nome" FROM "personagens";
DROP TABLE "personagens";
ALTER TABLE "new_personagens" RENAME TO "personagens";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
