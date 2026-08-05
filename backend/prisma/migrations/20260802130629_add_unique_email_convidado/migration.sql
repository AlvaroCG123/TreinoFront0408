/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `Convidado` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Convidado_email_key` ON `Convidado`(`email`);
