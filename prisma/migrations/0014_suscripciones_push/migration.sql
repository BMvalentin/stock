CREATE TABLE `SuscripcionPush` (
    `id` CHAR(64) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `endpoint` TEXT NOT NULL,
    `p256dh` VARCHAR(87) NOT NULL,
    `auth` VARCHAR(22) NOT NULL,
    `ultimaPruebaEn` DATETIME(3) NULL,

    INDEX `SuscripcionPush_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SuscripcionPush`
ADD CONSTRAINT `SuscripcionPush_usuarioId_fkey`
FOREIGN KEY (`usuarioId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
