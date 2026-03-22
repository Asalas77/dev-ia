# Inventory Frontend (Quasar + Vue)

Frontend de pruebas para consumir el backend AdonisJS del workspace.

## Requisitos

- Node.js 22+
- Backend ejecutándose en `http://localhost:3333`

## Configuración

1. Copia `.env.example` a `.env` si quieres cambiar la URL del backend.
2. Instala dependencias:
   - `npm install`
3. Ejecuta en desarrollo:
   - `npm run dev`
4. Compila producción:
   - `npm run build`

## Credenciales demo

- Tenant: `1`
- Email: `admin@inventory.local`
- Password: `Admin123!`

## Cobertura funcional

- Login JWT
- Menú dinámico desde `/api/v1/ui/menu`
- CRUD de tenants, users, roles, permissions, warehouses, positions y products
- Consulta de stocks
- Registro de movements
- Creación y seguimiento de counts
- Carga de imports Excel

## Ruta rápida de pruebas

1. Inicia backend en la carpeta raíz del workspace:
   - `npm run dev`
2. Inicia frontend en esta carpeta:
   - `npm run dev`
3. Abre `http://localhost:5173` e inicia sesión con:
   - Tenant: `1`
   - Email: `admin@inventory.local`
   - Password: `Admin123!`
4. Valida navegación y CRUD básico en este orden:
   - Dashboard
   - Tenants
   - Permissions
   - Roles
   - Users
   - Warehouses
   - Positions
   - Products
5. Valida módulos operativos:
   - Stocks (filtros)
   - Movements (alta de movimiento)
   - Counts (crear + actualizar progreso)
   - Imports (subir archivo xlsx/xls)
