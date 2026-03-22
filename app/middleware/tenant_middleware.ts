import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class TenantMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    if (ctx.request.method() === 'OPTIONS') {
      return next()
    }

    const headerName = env.get('TENANT_HEADER')
    const tenantRaw = ctx.request.header(headerName)

    if (!tenantRaw) {
      return ctx.response.badRequest({ message: `Missing tenant header: ${headerName}` })
    }

    const tenantId = Number(tenantRaw)
    if (!Number.isInteger(tenantId) || tenantId <= 0) {
      return ctx.response.badRequest({ message: 'Invalid tenant identifier' })
    }

    ;(ctx as any).tenantId = tenantId

    await db.rawQuery("SELECT set_config('app.current_tenant', ?, false)", [String(tenantId)])

    await next()
  }
}
