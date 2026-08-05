/*
  Warnings:

  - You are about to drop the column `status` on the `convidado` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `convidado` DROP COLUMN `status`,
    ADD COLUMN `checkin` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `checkin_em` DATETIME(3) NULL;
