/*
  Warnings:

  - You are about to drop the column `parModuleId` on the `parregistration` table. All the data in the column will be lost.
  - You are about to drop the column `parModuleId` on the `parsoftwarereq` table. All the data in the column will be lost.
  - You are about to drop the column `rangkaianListrikModuleId` on the `rangkaianlistrikregistration` table. All the data in the column will be lost.
  - You are about to drop the column `rangkaianListrikModuleId` on the `rangkaianlistriksoftwarereq` table. All the data in the column will be lost.
  - You are about to drop the column `sistemTertanamModuleId` on the `sistemtertanamregistration` table. All the data in the column will be lost.
  - You are about to drop the column `sistemTertanamModuleId` on the `sistemtertanamsoftwarereq` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `parregistration` DROP FOREIGN KEY `ParRegistration_parModuleId_fkey`;

-- DropForeignKey
ALTER TABLE `parsoftwarereq` DROP FOREIGN KEY `ParSoftwareReq_parModuleId_fkey`;

-- DropForeignKey
ALTER TABLE `rangkaianlistrikregistration` DROP FOREIGN KEY `RangkaianListrikRegistration_rangkaianListrikModuleId_fkey`;

-- DropForeignKey
ALTER TABLE `rangkaianlistriksoftwarereq` DROP FOREIGN KEY `RangkaianListrikSoftwareReq_rangkaianListrikModuleId_fkey`;

-- DropForeignKey
ALTER TABLE `sistemtertanamregistration` DROP FOREIGN KEY `SistemTertanamRegistration_sistemTertanamModuleId_fkey`;

-- DropForeignKey
ALTER TABLE `sistemtertanamsoftwarereq` DROP FOREIGN KEY `SistemTertanamSoftwareReq_sistemTertanamModuleId_fkey`;

-- DropIndex
DROP INDEX `ParRegistration_parModuleId_key` ON `parregistration`;

-- DropIndex
DROP INDEX `ParSoftwareReq_parModuleId_fkey` ON `parsoftwarereq`;

-- DropIndex
DROP INDEX `RangkaianListrikRegistration_rangkaianListrikModuleId_key` ON `rangkaianlistrikregistration`;

-- DropIndex
DROP INDEX `RangkaianListrikSoftwareReq_rangkaianListrikModuleId_fkey` ON `rangkaianlistriksoftwarereq`;

-- DropIndex
DROP INDEX `SistemTertanamRegistration_sistemTertanamModuleId_key` ON `sistemtertanamregistration`;

-- DropIndex
DROP INDEX `SistemTertanamSoftwareReq_sistemTertanamModuleId_fkey` ON `sistemtertanamsoftwarereq`;

-- AlterTable
ALTER TABLE `parregistration` DROP COLUMN `parModuleId`,
    ADD COLUMN `praktikumType` VARCHAR(191) NOT NULL DEFAULT 'par';

-- AlterTable
ALTER TABLE `parsoftwarereq` DROP COLUMN `parModuleId`;

-- AlterTable
ALTER TABLE `rangkaianlistrikregistration` DROP COLUMN `rangkaianListrikModuleId`,
    ADD COLUMN `praktikumType` VARCHAR(191) NOT NULL DEFAULT 'rangkaian-listrik';

-- AlterTable
ALTER TABLE `rangkaianlistriksoftwarereq` DROP COLUMN `rangkaianListrikModuleId`;

-- AlterTable
ALTER TABLE `sistemtertanamregistration` DROP COLUMN `sistemTertanamModuleId`,
    ADD COLUMN `praktikumType` VARCHAR(191) NOT NULL DEFAULT 'sistem-tertanam';

-- AlterTable
ALTER TABLE `sistemtertanamsoftwarereq` DROP COLUMN `sistemTertanamModuleId`;
