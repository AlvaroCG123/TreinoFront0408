-- AlterTable
ALTER TABLE `convidado` MODIFY `criado_em` VARCHAR(191) NOT NULL,
    MODIFY `checkin_em` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `usuario` MODIFY `criado_em` VARCHAR(191) NOT NULL;
