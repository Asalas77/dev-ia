import db from '@adonisjs/lucid/services/db'

export default class MenuService {
  static async getForUser(tenantId: number, userId: number) {
    const permissionRows = await db
      .from('user_roles as ur')
      .innerJoin('role_permissions as rp', 'rp.role_id', 'ur.role_id')
      .innerJoin('permissions as p', 'p.id', 'rp.permission_id')
      .where('ur.tenant_id', tenantId)
      .where('ur.user_id', userId)
      .select('p.code')

    const permissionCodes = new Set(permissionRows.map((row) => row.code))

    const menus = await db
      .from('menus')
      .where('tenant_id', tenantId)
      .where('is_active', true)
      .where('feature_enabled', true)
      .orderBy('order_index', 'asc')

    const submenus = await db
      .from('submenus')
      .where('tenant_id', tenantId)
      .where('is_active', true)
      .where('feature_enabled', true)
      .orderBy('order_index', 'asc')

    return menus
      .filter((menu) => !menu.permission_code || permissionCodes.has(menu.permission_code))
      .map((menu) => ({
        ...menu,
        submenus: submenus.filter(
          (submenu) =>
            submenu.menu_id === menu.id &&
            (!submenu.permission_code || permissionCodes.has(submenu.permission_code))
        ),
      }))
  }
}
