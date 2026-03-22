/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [{"old":"/api/v1/auth/login","type":0,"val":"api","end":""},{"old":"/api/v1/auth/login","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/login","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.refresh': {
    methods: ["POST"],
    pattern: '/api/v1/auth/refresh',
    tokens: [{"old":"/api/v1/auth/refresh","type":0,"val":"api","end":""},{"old":"/api/v1/auth/refresh","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/refresh","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/refresh","type":0,"val":"refresh","end":""}],
    types: placeholder as Registry['auth.refresh']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/v1/auth/logout',
    tokens: [{"old":"/api/v1/auth/logout","type":0,"val":"api","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'ui_menu.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/ui/menu',
    tokens: [{"old":"/api/v1/ui/menu","type":0,"val":"api","end":""},{"old":"/api/v1/ui/menu","type":0,"val":"v1","end":""},{"old":"/api/v1/ui/menu","type":0,"val":"ui","end":""},{"old":"/api/v1/ui/menu","type":0,"val":"menu","end":""}],
    types: placeholder as Registry['ui_menu.index']['types'],
  },
  'tenants.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/tenants',
    tokens: [{"old":"/api/v1/tenants","type":0,"val":"api","end":""},{"old":"/api/v1/tenants","type":0,"val":"v1","end":""},{"old":"/api/v1/tenants","type":0,"val":"tenants","end":""}],
    types: placeholder as Registry['tenants.index']['types'],
  },
  'tenants.store': {
    methods: ["POST"],
    pattern: '/api/v1/tenants',
    tokens: [{"old":"/api/v1/tenants","type":0,"val":"api","end":""},{"old":"/api/v1/tenants","type":0,"val":"v1","end":""},{"old":"/api/v1/tenants","type":0,"val":"tenants","end":""}],
    types: placeholder as Registry['tenants.store']['types'],
  },
  'tenants.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/tenants/:id',
    tokens: [{"old":"/api/v1/tenants/:id","type":0,"val":"api","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"tenants","end":""},{"old":"/api/v1/tenants/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['tenants.show']['types'],
  },
  'tenants.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/tenants/:id',
    tokens: [{"old":"/api/v1/tenants/:id","type":0,"val":"api","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"tenants","end":""},{"old":"/api/v1/tenants/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['tenants.update']['types'],
  },
  'tenants.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/tenants/:id',
    tokens: [{"old":"/api/v1/tenants/:id","type":0,"val":"api","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/tenants/:id","type":0,"val":"tenants","end":""},{"old":"/api/v1/tenants/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['tenants.destroy']['types'],
  },
  'users.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users',
    tokens: [{"old":"/api/v1/users","type":0,"val":"api","end":""},{"old":"/api/v1/users","type":0,"val":"v1","end":""},{"old":"/api/v1/users","type":0,"val":"users","end":""}],
    types: placeholder as Registry['users.index']['types'],
  },
  'users.store': {
    methods: ["POST"],
    pattern: '/api/v1/users',
    tokens: [{"old":"/api/v1/users","type":0,"val":"api","end":""},{"old":"/api/v1/users","type":0,"val":"v1","end":""},{"old":"/api/v1/users","type":0,"val":"users","end":""}],
    types: placeholder as Registry['users.store']['types'],
  },
  'users.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.show']['types'],
  },
  'users.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.update']['types'],
  },
  'users.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.destroy']['types'],
  },
  'roles.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/roles',
    tokens: [{"old":"/api/v1/roles","type":0,"val":"api","end":""},{"old":"/api/v1/roles","type":0,"val":"v1","end":""},{"old":"/api/v1/roles","type":0,"val":"roles","end":""}],
    types: placeholder as Registry['roles.index']['types'],
  },
  'roles.store': {
    methods: ["POST"],
    pattern: '/api/v1/roles',
    tokens: [{"old":"/api/v1/roles","type":0,"val":"api","end":""},{"old":"/api/v1/roles","type":0,"val":"v1","end":""},{"old":"/api/v1/roles","type":0,"val":"roles","end":""}],
    types: placeholder as Registry['roles.store']['types'],
  },
  'roles.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/roles/:id',
    tokens: [{"old":"/api/v1/roles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"roles","end":""},{"old":"/api/v1/roles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['roles.show']['types'],
  },
  'roles.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/roles/:id',
    tokens: [{"old":"/api/v1/roles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"roles","end":""},{"old":"/api/v1/roles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['roles.update']['types'],
  },
  'roles.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/roles/:id',
    tokens: [{"old":"/api/v1/roles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/roles/:id","type":0,"val":"roles","end":""},{"old":"/api/v1/roles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['roles.destroy']['types'],
  },
  'permissions.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/permissions',
    tokens: [{"old":"/api/v1/permissions","type":0,"val":"api","end":""},{"old":"/api/v1/permissions","type":0,"val":"v1","end":""},{"old":"/api/v1/permissions","type":0,"val":"permissions","end":""}],
    types: placeholder as Registry['permissions.index']['types'],
  },
  'permissions.store': {
    methods: ["POST"],
    pattern: '/api/v1/permissions',
    tokens: [{"old":"/api/v1/permissions","type":0,"val":"api","end":""},{"old":"/api/v1/permissions","type":0,"val":"v1","end":""},{"old":"/api/v1/permissions","type":0,"val":"permissions","end":""}],
    types: placeholder as Registry['permissions.store']['types'],
  },
  'permissions.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/permissions/:id',
    tokens: [{"old":"/api/v1/permissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"permissions","end":""},{"old":"/api/v1/permissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['permissions.show']['types'],
  },
  'permissions.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/permissions/:id',
    tokens: [{"old":"/api/v1/permissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"permissions","end":""},{"old":"/api/v1/permissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['permissions.update']['types'],
  },
  'permissions.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/permissions/:id',
    tokens: [{"old":"/api/v1/permissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/permissions/:id","type":0,"val":"permissions","end":""},{"old":"/api/v1/permissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['permissions.destroy']['types'],
  },
  'warehouses.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/warehouses',
    tokens: [{"old":"/api/v1/warehouses","type":0,"val":"api","end":""},{"old":"/api/v1/warehouses","type":0,"val":"v1","end":""},{"old":"/api/v1/warehouses","type":0,"val":"warehouses","end":""}],
    types: placeholder as Registry['warehouses.index']['types'],
  },
  'warehouses.store': {
    methods: ["POST"],
    pattern: '/api/v1/warehouses',
    tokens: [{"old":"/api/v1/warehouses","type":0,"val":"api","end":""},{"old":"/api/v1/warehouses","type":0,"val":"v1","end":""},{"old":"/api/v1/warehouses","type":0,"val":"warehouses","end":""}],
    types: placeholder as Registry['warehouses.store']['types'],
  },
  'warehouses.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/warehouses/:id',
    tokens: [{"old":"/api/v1/warehouses/:id","type":0,"val":"api","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"warehouses","end":""},{"old":"/api/v1/warehouses/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['warehouses.show']['types'],
  },
  'warehouses.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/warehouses/:id',
    tokens: [{"old":"/api/v1/warehouses/:id","type":0,"val":"api","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"warehouses","end":""},{"old":"/api/v1/warehouses/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['warehouses.update']['types'],
  },
  'warehouses.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/warehouses/:id',
    tokens: [{"old":"/api/v1/warehouses/:id","type":0,"val":"api","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/warehouses/:id","type":0,"val":"warehouses","end":""},{"old":"/api/v1/warehouses/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['warehouses.destroy']['types'],
  },
  'positions.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/positions',
    tokens: [{"old":"/api/v1/positions","type":0,"val":"api","end":""},{"old":"/api/v1/positions","type":0,"val":"v1","end":""},{"old":"/api/v1/positions","type":0,"val":"positions","end":""}],
    types: placeholder as Registry['positions.index']['types'],
  },
  'positions.store': {
    methods: ["POST"],
    pattern: '/api/v1/positions',
    tokens: [{"old":"/api/v1/positions","type":0,"val":"api","end":""},{"old":"/api/v1/positions","type":0,"val":"v1","end":""},{"old":"/api/v1/positions","type":0,"val":"positions","end":""}],
    types: placeholder as Registry['positions.store']['types'],
  },
  'positions.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/positions/:id',
    tokens: [{"old":"/api/v1/positions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"positions","end":""},{"old":"/api/v1/positions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['positions.show']['types'],
  },
  'positions.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/positions/:id',
    tokens: [{"old":"/api/v1/positions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"positions","end":""},{"old":"/api/v1/positions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['positions.update']['types'],
  },
  'positions.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/positions/:id',
    tokens: [{"old":"/api/v1/positions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/positions/:id","type":0,"val":"positions","end":""},{"old":"/api/v1/positions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['positions.destroy']['types'],
  },
  'products.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products',
    tokens: [{"old":"/api/v1/products","type":0,"val":"api","end":""},{"old":"/api/v1/products","type":0,"val":"v1","end":""},{"old":"/api/v1/products","type":0,"val":"products","end":""}],
    types: placeholder as Registry['products.index']['types'],
  },
  'products.store': {
    methods: ["POST"],
    pattern: '/api/v1/products',
    tokens: [{"old":"/api/v1/products","type":0,"val":"api","end":""},{"old":"/api/v1/products","type":0,"val":"v1","end":""},{"old":"/api/v1/products","type":0,"val":"products","end":""}],
    types: placeholder as Registry['products.store']['types'],
  },
  'products.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products/:id',
    tokens: [{"old":"/api/v1/products/:id","type":0,"val":"api","end":""},{"old":"/api/v1/products/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/products/:id","type":0,"val":"products","end":""},{"old":"/api/v1/products/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['products.show']['types'],
  },
  'products.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/products/:id',
    tokens: [{"old":"/api/v1/products/:id","type":0,"val":"api","end":""},{"old":"/api/v1/products/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/products/:id","type":0,"val":"products","end":""},{"old":"/api/v1/products/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['products.update']['types'],
  },
  'products.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/products/:id',
    tokens: [{"old":"/api/v1/products/:id","type":0,"val":"api","end":""},{"old":"/api/v1/products/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/products/:id","type":0,"val":"products","end":""},{"old":"/api/v1/products/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['products.destroy']['types'],
  },
  'stocks.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/stocks',
    tokens: [{"old":"/api/v1/stocks","type":0,"val":"api","end":""},{"old":"/api/v1/stocks","type":0,"val":"v1","end":""},{"old":"/api/v1/stocks","type":0,"val":"stocks","end":""}],
    types: placeholder as Registry['stocks.index']['types'],
  },
  'movements.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/movements',
    tokens: [{"old":"/api/v1/movements","type":0,"val":"api","end":""},{"old":"/api/v1/movements","type":0,"val":"v1","end":""},{"old":"/api/v1/movements","type":0,"val":"movements","end":""}],
    types: placeholder as Registry['movements.index']['types'],
  },
  'movements.store': {
    methods: ["POST"],
    pattern: '/api/v1/movements',
    tokens: [{"old":"/api/v1/movements","type":0,"val":"api","end":""},{"old":"/api/v1/movements","type":0,"val":"v1","end":""},{"old":"/api/v1/movements","type":0,"val":"movements","end":""}],
    types: placeholder as Registry['movements.store']['types'],
  },
  'counts.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/counts',
    tokens: [{"old":"/api/v1/counts","type":0,"val":"api","end":""},{"old":"/api/v1/counts","type":0,"val":"v1","end":""},{"old":"/api/v1/counts","type":0,"val":"counts","end":""}],
    types: placeholder as Registry['counts.index']['types'],
  },
  'counts.store': {
    methods: ["POST"],
    pattern: '/api/v1/counts',
    tokens: [{"old":"/api/v1/counts","type":0,"val":"api","end":""},{"old":"/api/v1/counts","type":0,"val":"v1","end":""},{"old":"/api/v1/counts","type":0,"val":"counts","end":""}],
    types: placeholder as Registry['counts.store']['types'],
  },
  'counts.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/counts/:id',
    tokens: [{"old":"/api/v1/counts/:id","type":0,"val":"api","end":""},{"old":"/api/v1/counts/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/counts/:id","type":0,"val":"counts","end":""},{"old":"/api/v1/counts/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['counts.show']['types'],
  },
  'counts.update_progress': {
    methods: ["PATCH"],
    pattern: '/api/v1/counts/:id/progress',
    tokens: [{"old":"/api/v1/counts/:id/progress","type":0,"val":"api","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"v1","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"counts","end":""},{"old":"/api/v1/counts/:id/progress","type":1,"val":"id","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"progress","end":""}],
    types: placeholder as Registry['counts.update_progress']['types'],
  },
  'counts.progress': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/counts/:id/progress',
    tokens: [{"old":"/api/v1/counts/:id/progress","type":0,"val":"api","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"v1","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"counts","end":""},{"old":"/api/v1/counts/:id/progress","type":1,"val":"id","end":""},{"old":"/api/v1/counts/:id/progress","type":0,"val":"progress","end":""}],
    types: placeholder as Registry['counts.progress']['types'],
  },
  'counts.stream': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/counts/:id/stream',
    tokens: [{"old":"/api/v1/counts/:id/stream","type":0,"val":"api","end":""},{"old":"/api/v1/counts/:id/stream","type":0,"val":"v1","end":""},{"old":"/api/v1/counts/:id/stream","type":0,"val":"counts","end":""},{"old":"/api/v1/counts/:id/stream","type":1,"val":"id","end":""},{"old":"/api/v1/counts/:id/stream","type":0,"val":"stream","end":""}],
    types: placeholder as Registry['counts.stream']['types'],
  },
  'imports.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/imports',
    tokens: [{"old":"/api/v1/imports","type":0,"val":"api","end":""},{"old":"/api/v1/imports","type":0,"val":"v1","end":""},{"old":"/api/v1/imports","type":0,"val":"imports","end":""}],
    types: placeholder as Registry['imports.index']['types'],
  },
  'imports.store': {
    methods: ["POST"],
    pattern: '/api/v1/imports',
    tokens: [{"old":"/api/v1/imports","type":0,"val":"api","end":""},{"old":"/api/v1/imports","type":0,"val":"v1","end":""},{"old":"/api/v1/imports","type":0,"val":"imports","end":""}],
    types: placeholder as Registry['imports.store']['types'],
  },
  'imports.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/imports/:id',
    tokens: [{"old":"/api/v1/imports/:id","type":0,"val":"api","end":""},{"old":"/api/v1/imports/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/imports/:id","type":0,"val":"imports","end":""},{"old":"/api/v1/imports/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['imports.show']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
