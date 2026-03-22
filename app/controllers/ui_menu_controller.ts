import type { HttpContext } from '@adonisjs/core/http'
import MenuService from '#services/menu_service'

export default class UiMenuController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const authUser = (request.ctx as any).authUser
    const menu = await MenuService.getForUser(tenantId, authUser.sub)

    return { data: menu }
  }
}
