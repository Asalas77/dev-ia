# Inventory Backend (AdonisJS 7)

Backend API para toma de inventarios multi-tenant con AdonisJS 7.

## Stack

- AdonisJS 7 + TypeScript
- PostgreSQL + Lucid + Row-Level Security (RLS)
- JWT access/refresh tokens
- Redis + BullMQ para importaciones Excel asíncronas
- SSE para progreso en tiempo real de conteos

## Variables de entorno

Completa `.env` a partir de `.env.example`:

- `DB_CONNECTION=pg`
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`
- `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
- `JWT_ACCESS_TTL`, `JWT_REFRESH_TTL`
- `TENANT_HEADER=x-tenant-id`

## Puesta en marcha

```bash
npm install
node ace migration:run
node ace db:seed
npm run dev
```

La API arranca en `http://localhost:3333`.

## Datos iniciales

El seeder [database/seeders/inventory_bootstrap_seeder.ts](database/seeders/inventory_bootstrap_seeder.ts) crea:

- tenant demo: `Demo Company`
- slug: `demo-company`
- rol: `ADMIN`
- usuario admin: `admin@inventory.local`
- contraseña: `Admin123!`

Para autenticarte con los datos iniciales usa el header `x-tenant-id: 1`.

## Encabezados requeridos

Todos los endpoints requieren:

- `x-tenant-id`: ID del tenant activo
- `Authorization: Bearer <access_token>` en rutas protegidas

## Endpoints principales

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/ui/menu`
- CRUD:
  - `/api/v1/tenants`
  - `/api/v1/users`
  - `/api/v1/roles`
  - `/api/v1/permissions`
  - `/api/v1/warehouses`
  - `/api/v1/positions`
  - `/api/v1/products`
- `GET /api/v1/stocks`
- `GET/POST /api/v1/movements`
- `GET/POST /api/v1/counts`
- `PATCH /api/v1/counts/:id/progress`
- `GET /api/v1/counts/:id/progress`
- `GET /api/v1/counts/:id/stream` (SSE)
- `GET/POST /api/v1/imports`
- `GET /api/v1/imports/:id`

## RLS (multi-tenant)

Las tablas tenant-scoped incluyen política RLS usando:

- `current_setting('app.current_tenant', true)`

El middleware `tenant_middleware` inyecta el tenant desde header y ejecuta `set_config('app.current_tenant', ...)`.

## Importación Excel

- Subida de archivo en `POST /api/v1/imports` (`multipart/form-data`, campo `file`)
- Job en cola `imports` (BullMQ)
- Worker inicializado en `start/queues.ts`

## Nota

Este código es base funcional para acelerar el desarrollo. Antes de producción se recomienda agregar pruebas automatizadas, endurecer permisos por recurso, auditoría extendida y estrategia de despliegue de workers separada.
