ALTER TABLE `ConfiguracionGeneral`
    ADD COLUMN `logo` MEDIUMBLOB NULL,
    ADD COLUMN `logoVersion` CHAR(64) NULL,
    ADD COLUMN `favicon` MEDIUMBLOB NULL,
    ADD COLUMN `faviconVersion` CHAR(64) NULL;
