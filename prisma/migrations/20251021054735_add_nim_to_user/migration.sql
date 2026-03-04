/*
  Warnings:

  - Added the required column `nim` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `peminjaman` ADD COLUMN `alasan` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `nim` VARCHAR(191) NOT NULL DEFAULT '00000000';
