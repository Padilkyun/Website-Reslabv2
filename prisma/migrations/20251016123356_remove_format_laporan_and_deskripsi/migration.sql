/*
  Warnings:

  - You are about to drop the column `deskripsi` on the `parmodule` table. All the data in the column will be lost.
  - You are about to drop the column `formatLaporan` on the `parmodule` table. All the data in the column will be lost.
  - You are about to drop the column `deskripsi` on the `rangkaianlistrikmodule` table. All the data in the column will be lost.
  - You are about to drop the column `formatLaporan` on the `rangkaianlistrikmodule` table. All the data in the column will be lost.
  - You are about to drop the column `deskripsi` on the `sistemtertanammodule` table. All the data in the column will be lost.
  - You are about to drop the column `formatLaporan` on the `sistemtertanammodule` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `parmodule` DROP COLUMN `deskripsi`,
    DROP COLUMN `formatLaporan`;

-- AlterTable
ALTER TABLE `rangkaianlistrikmodule` DROP COLUMN `deskripsi`,
    DROP COLUMN `formatLaporan`;

-- AlterTable
ALTER TABLE `sistemtertanammodule` DROP COLUMN `deskripsi`,
    DROP COLUMN `formatLaporan`;
