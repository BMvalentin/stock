-- Migración a Auth0.
-- 1. Vincula cada `User` local con su identidad de Auth0 (`sub`).
-- 2. Elimina el almacenamiento local de contraseñas: Auth0 gestiona las
--    credenciales, por lo que `passwordHash` deja de existir.
-- 3. Elimina las tablas del adaptador de Auth.js (`Account`, `Session`,
--    `VerificationToken`), que ya no se usan.

-- 1. Identidad de Auth0. Se completa en el primer login (por `sub` o correo).
ALTER TABLE `User` ADD COLUMN `auth0Id` VARCHAR(191) NULL;

CREATE UNIQUE INDEX `User_auth0Id_key` ON `User`(`auth0Id`);

-- 2. Sin contraseñas locales.
ALTER TABLE `User` DROP COLUMN `passwordHash`;

-- 3. Tablas obsoletas del adaptador de Auth.js.
DROP TABLE `VerificationToken`;

DROP TABLE `Account`;

DROP TABLE `Session`;
