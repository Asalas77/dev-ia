import type { ResourceConfig } from '@/types/api'
import { fetchLookupOptions, getResource } from './backend'

function cleanupPayload(form: Record<string, any>) {
  const payload: Record<string, any> = {}

  Object.entries(form).forEach(([key, value]) => {
    if (value === '') {
      payload[key] = null
      return
    }

    payload[key] = value
  })

  return payload
}

export const resourceConfigs: Record<string, ResourceConfig> = {
  tenants: {
    title: 'Tenants',
    endpoint: '/tenants',
    emptyRecord: () => ({ name: '', slug: '', isActive: true }),
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'slug', label: 'Slug', required: true },
      { name: 'isActive', label: 'Activo', type: 'toggle', defaultValue: true, hideInTable: true },
    ],
    mapFormToPayload: cleanupPayload,
  },
  users: {
    title: 'Usuarios',
    endpoint: '/users',
    emptyRecord: () => ({
      fullName: '',
      email: '',
      password: '',
      accountId: null,
      centerId: null,
      roleIds: [],
      isActive: true,
    }),
    fields: [
      { name: 'fullName', label: 'Nombre completo' },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', createOnly: true },
      { name: 'accountId', label: 'Cuenta', type: 'number', hideInTable: true },
      { name: 'centerId', label: 'Centro', type: 'number', hideInTable: true },
      {
        name: 'roleIds',
        label: 'Roles',
        type: 'multiselect',
        lookupKey: 'roles',
        hideInTable: true,
      },
      { name: 'isActive', label: 'Activo', type: 'toggle', defaultValue: true, hideInTable: true },
    ],
    lookups: {
      roles: () => fetchLookupOptions('/roles', 'name'),
    },
    loadEditRecord: async (id) => {
      const row = await getResource('/users', id)
      return {
        fullName: row.full_name ?? '',
        email: row.email,
        password: '',
        accountId: row.account_id,
        centerId: row.center_id,
        roleIds: [],
        isActive: row.is_active,
      }
    },
    mapRowToForm: (row) => ({
      fullName: row.full_name ?? '',
      email: row.email,
      password: '',
      accountId: row.account_id,
      centerId: row.center_id,
      roleIds: [],
      isActive: row.is_active,
    }),
    mapFormToPayload: (form) => {
      const payload = cleanupPayload(form)
      if (!payload.password) delete payload.password
      return payload
    },
  },
  roles: {
    title: 'Roles',
    endpoint: '/roles',
    emptyRecord: () => ({ name: '', code: '', description: '', isSystem: false, permissionIds: [] }),
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'code', label: 'Código', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea', hideInTable: true },
      { name: 'isSystem', label: 'Sistema', type: 'toggle', defaultValue: false, hideInTable: true },
      {
        name: 'permissionIds',
        label: 'Permisos',
        type: 'multiselect',
        lookupKey: 'permissions',
        hideInTable: true,
      },
    ],
    lookups: {
      permissions: () => fetchLookupOptions('/permissions', 'name'),
    },
    loadEditRecord: async (id) => {
      const row = await getResource('/roles', id)
      return {
        name: row.name,
        code: row.code,
        description: row.description ?? '',
        isSystem: row.is_system,
        permissionIds: (row.permissions ?? []).map((permission: Record<string, any>) => permission.id),
      }
    },
    mapRowToForm: (row) => ({
      name: row.name,
      code: row.code,
      description: row.description ?? '',
      isSystem: row.is_system,
      permissionIds: [],
    }),
    mapFormToPayload: cleanupPayload,
  },
  permissions: {
    title: 'Permisos',
    endpoint: '/permissions',
    emptyRecord: () => ({ name: '', code: '', description: '' }),
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'code', label: 'Código', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea', hideInTable: true },
    ],
    mapFormToPayload: cleanupPayload,
  },
  warehouses: {
    title: 'Bodegas',
    endpoint: '/warehouses',
    emptyRecord: () => ({ name: '', code: '', centerId: null, address: '', isActive: true }),
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'code', label: 'Código', required: true },
      { name: 'centerId', label: 'Centro ID', type: 'number', hideInTable: true },
      { name: 'address', label: 'Dirección', type: 'textarea', hideInTable: true },
      { name: 'isActive', label: 'Activo', type: 'toggle', defaultValue: true, hideInTable: true },
    ],
    mapRowToForm: (row) => ({
      name: row.name,
      code: row.code,
      centerId: row.center_id,
      address: row.address ?? '',
      isActive: row.is_active,
    }),
    mapFormToPayload: cleanupPayload,
  },
  positions: {
    title: 'Posiciones',
    endpoint: '/positions',
    emptyRecord: () => ({ warehouseId: null, code: '', description: '', isActive: true }),
    fields: [
      {
        name: 'warehouseId',
        label: 'Bodega',
        type: 'select',
        lookupKey: 'warehouses',
        required: true,
      },
      { name: 'code', label: 'Código', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea', hideInTable: true },
      { name: 'isActive', label: 'Activo', type: 'toggle', defaultValue: true, hideInTable: true },
    ],
    lookups: {
      warehouses: () => fetchLookupOptions('/warehouses', 'name'),
    },
    mapRowToForm: (row) => ({
      warehouseId: row.warehouse_id,
      code: row.code,
      description: row.description ?? '',
      isActive: row.is_active,
    }),
    mapFormToPayload: cleanupPayload,
  },
  products: {
    title: 'Productos',
    endpoint: '/products',
    emptyRecord: () => ({ sku: '', name: '', description: '', uom: '', isActive: true }),
    fields: [
      { name: 'sku', label: 'SKU', required: true },
      { name: 'name', label: 'Nombre', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea', hideInTable: true },
      { name: 'uom', label: 'UOM', hideInTable: true },
      { name: 'isActive', label: 'Activo', type: 'toggle', defaultValue: true, hideInTable: true },
    ],
    mapRowToForm: (row) => ({
      sku: row.sku,
      name: row.name,
      description: row.description ?? '',
      uom: row.uom ?? '',
      isActive: row.is_active,
    }),
    mapFormToPayload: cleanupPayload,
  },
}
