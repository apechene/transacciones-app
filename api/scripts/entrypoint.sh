#!/bin/sh
set -e


# Genera cliente Prisma y aplica migraciones
npx prisma generate
npx prisma migrate deploy


# Inicia la app en dev si existe el código fuente montado, si no, prod
if [ -f tsconfig.json ]; then
npm run start:dev
else
node dist/main.js
fi