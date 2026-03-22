import hash from '@adonisjs/core/services/hash'
import db from '@adonisjs/lucid/services/db'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

type PermissionSeed = {
  code: string
  name: string
  description: string
}

type MenuSeed = {
  name: string
  icon: string | null
  path: string | null
  orderIndex: number
  permissionCode: string | null
  submenus: Array<{
    name: string
    path: string
    orderIndex: number
    permissionCode: string | null
  }>
}

const DEFAULT_TENANT = {
  name: 'Demo Company',
  slug: 'demo-company',
}

const DEFAULT_ADMIN = {
  fullName: 'Administrador General',
  email: 'admin@inventory.local',
  password: 'Admin123!',
}

const permissions: PermissionSeed[] = [
  { code: 'tenants.manage', name: 'Gestionar tenants', description: 'Permite administrar tenants globales' },
  { code: 'users.manage', name: 'Gestionar usuarios', description: 'Permite administrar usuarios' },
  { code: 'roles.manage', name: 'Gestionar roles', description: 'Permite administrar roles' },
  {
    code: 'permissions.manage',
    name: 'Gestionar permisos',
    description: 'Permite administrar permisos',
  },
  {
    code: 'warehouses.manage',
    name: 'Gestionar bodegas',
    description: 'Permite administrar bodegas',
  },
  {
    code: 'positions.manage',
    name: 'Gestionar posiciones',
    description: 'Permite administrar posiciones',
  },
  { code: 'products.manage', name: 'Gestionar productos', description: 'Permite administrar productos' },
  { code: 'stocks.view', name: 'Ver stock', description: 'Permite consultar existencias' },
  {
    code: 'movements.manage',
    name: 'Gestionar movimientos',
    description: 'Permite registrar y consultar movimientos',
  },
  { code: 'counts.manage', name: 'Gestionar conteos', description: 'Permite administrar conteos' },
  {
    code: 'imports.manage',
    name: 'Gestionar importaciones',
    description: 'Permite cargar y consultar importaciones',
  },
]

const menus: MenuSeed[] = [
  {
    name: 'Administración',
    icon: 'settings',
    path: null,
    orderIndex: 10,
    permissionCode: null,
    submenus: [
      { name: 'Tenants', path: '/tenants', orderIndex: 10, permissionCode: 'tenants.manage' },
      { name: 'Usuarios', path: '/users', orderIndex: 20, permissionCode: 'users.manage' },
      { name: 'Roles', path: '/roles', orderIndex: 30, permissionCode: 'roles.manage' },
      {
        name: 'Permisos',
        path: '/permissions',
        orderIndex: 40,
        permissionCode: 'permissions.manage',
      },
    ],
  },
  {
    name: 'Maestros',
    icon: 'database',
    path: null,
    orderIndex: 20,
    permissionCode: null,
    submenus: [
      {
        name: 'Bodegas',
        path: '/warehouses',
        orderIndex: 10,
        permissionCode: 'warehouses.manage',
      },
      {
        name: 'Posiciones',
        path: '/positions',
        orderIndex: 20,
        permissionCode: 'positions.manage',
      },
      {
        name: 'Productos',
        path: '/products',
        orderIndex: 30,
        permissionCode: 'products.manage',
      },
    ],
  },
  {
    name: 'Inventario',
    icon: 'boxes',
    path: null,
    orderIndex: 30,
    permissionCode: null,
    submenus: [
      { name: 'Stock', path: '/stocks', orderIndex: 10, permissionCode: 'stocks.view' },
      {
        name: 'Movimientos',
        path: '/movements',
        orderIndex: 20,
        permissionCode: 'movements.manage',
      },
      { name: 'Conteos', path: '/counts', orderIndex: 30, permissionCode: 'counts.manage' },
      {
        name: 'Importaciones',
        path: '/imports',
        orderIndex: 40,
        permissionCode: 'imports.manage',
      },
    ],
  },
]

export default class extends BaseSeeder {
  async run() {
    const now = DateTime.utc().toSQL()

    await db.transaction(async (trx) => {
      let tenant = await trx.from('tenants').where('slug', DEFAULT_TENANT.slug).first()

      if (!tenant) {
        ;[tenant] = await trx
          .table('tenants')
          .insert({
            name: DEFAULT_TENANT.name,
            slug: DEFAULT_TENANT.slug,
            is_active: true,
            created_at: now,
          })
          .returning(['id', 'name', 'slug'])
      }

      const tenantId = Number(tenant.id)

      await trx.rawQuery(`SELECT set_config('app.current_tenant', ?, true)`, [String(tenantId)])

      const permissionIds = new Map<string, number>()

      for (const permission of permissions) {
        let row = await trx
          .from('permissions')
          .where('tenant_id', tenantId)
          .where('code', permission.code)
          .first()

        if (!row) {
          ;[row] = await trx
            .table('permissions')
            .insert({
              tenant_id: tenantId,
              name: permission.name,
              code: permission.code,
              description: permission.description,
              created_at: now,
            })
            .returning(['id', 'code'])
        } else {
          ;[row] = await trx
            .from('permissions')
            .where('id', row.id)
            .update(
              {
                name: permission.name,
                description: permission.description,
                updated_at: now,
              },
              ['id', 'code']
            )
        }

        permissionIds.set(permission.code, Number(row.id))
      }

      let role = await trx.from('roles').where('tenant_id', tenantId).where('code', 'ADMIN').first()

      if (!role) {
        ;[role] = await trx
          .table('roles')
          .insert({
            tenant_id: tenantId,
            name: 'Administrador',
            code: 'ADMIN',
            description: 'Acceso total a la plataforma',
            is_system: true,
            created_at: now,
          })
          .returning(['id'])
      } else {
        ;[role] = await trx
          .from('roles')
          .where('id', role.id)
          .update(
            {
              name: 'Administrador',
              description: 'Acceso total a la plataforma',
              is_system: true,
              updated_at: now,
            },
            ['id']
          )
      }

      const roleId = Number(role.id)

      for (const permissionId of permissionIds.values()) {
        const existingRolePermission = await trx
          .from('role_permissions')
          .where('tenant_id', tenantId)
          .where('role_id', roleId)
          .where('permission_id', permissionId)
          .first()

        if (!existingRolePermission) {
          await trx.table('role_permissions').insert({
            tenant_id: tenantId,
            role_id: roleId,
            permission_id: permissionId,
            created_at: now,
          })
        }
      }

      let user = await trx
        .from('users')
        .where('tenant_id', tenantId)
        .where('email', DEFAULT_ADMIN.email)
        .first()

      const passwordHash = await hash.make(DEFAULT_ADMIN.password)

      if (!user) {
        ;[user] = await trx
          .table('users')
          .insert({
            tenant_id: tenantId,
            account_id: null,
            center_id: null,
            full_name: DEFAULT_ADMIN.fullName,
            email: DEFAULT_ADMIN.email,
            password: passwordHash,
            is_active: true,
            created_at: now,
          })
          .returning(['id'])
      } else {
        ;[user] = await trx
          .from('users')
          .where('id', user.id)
          .update(
            {
              full_name: DEFAULT_ADMIN.fullName,
              password: passwordHash,
              is_active: true,
              updated_at: now,
            },
            ['id']
          )
      }

      const userId = Number(user.id)

      const existingUserRole = await trx
        .from('user_roles')
        .where('tenant_id', tenantId)
        .where('user_id', userId)
        .where('role_id', roleId)
        .first()

      if (!existingUserRole) {
        await trx.table('user_roles').insert({
          tenant_id: tenantId,
          user_id: userId,
          role_id: roleId,
          created_at: now,
        })
      }

      for (const menu of menus) {
        let menuRow = await trx.from('menus').where('tenant_id', tenantId).where('name', menu.name).first()

        if (!menuRow) {
          ;[menuRow] = await trx
            .table('menus')
            .insert({
              tenant_id: tenantId,
              name: menu.name,
              icon: menu.icon,
              path: menu.path,
              order_index: menu.orderIndex,
              permission_code: menu.permissionCode,
              feature_enabled: true,
              is_active: true,
              created_at: now,
            })
            .returning(['id'])
        } else {
          ;[menuRow] = await trx
            .from('menus')
            .where('id', menuRow.id)
            .update(
              {
                icon: menu.icon,
                path: menu.path,
                order_index: menu.orderIndex,
                permission_code: menu.permissionCode,
                feature_enabled: true,
                is_active: true,
                updated_at: now,
              },
              ['id']
            )
        }

        const menuId = Number(menuRow.id)

        for (const submenu of menu.submenus) {
          const existingSubmenu = await trx
            .from('submenus')
            .where('tenant_id', tenantId)
            .where('menu_id', menuId)
            .where('path', submenu.path)
            .first()

          if (!existingSubmenu) {
            await trx.table('submenus').insert({
              tenant_id: tenantId,
              menu_id: menuId,
              name: submenu.name,
              path: submenu.path,
              order_index: submenu.orderIndex,
              permission_code: submenu.permissionCode,
              feature_enabled: true,
              is_active: true,
              created_at: now,
            })
          } else {
            await trx
              .from('submenus')
              .where('id', existingSubmenu.id)
              .update({
                name: submenu.name,
                order_index: submenu.orderIndex,
                permission_code: submenu.permissionCode,
                feature_enabled: true,
                is_active: true,
                updated_at: now,
              })
          }
        }
      }
    })
  }
}
