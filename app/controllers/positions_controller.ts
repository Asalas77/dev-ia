import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createPositionValidator } from '#validators/master_data'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class PositionsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('positions').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const position = await db
      .from('positions')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .first()
    if (!position) return response.notFound({ message: 'Position not found' })
    return position
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createPositionValidator)

    const [position] = await db
      .table('positions')
      .insert({
        tenant_id: tenantId,
        warehouse_id: payload.warehouseId,
        code: payload.code,
        description: payload.description ?? null,
        is_active: payload.isActive ?? true,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return position
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createPositionValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [position] = await db
      .from('positions')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        warehouse_id: payload.warehouseId,
        code: payload.code,
        description: payload.description ?? null,
        is_active: payload.isActive ?? true,
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!position) {
      return resolveOptimisticFailure({
        existsQuery: db.from('positions').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Position',
      })
    }

    return position
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db.from('positions').where('tenant_id', tenantId).where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'Position not found' })
    return { deleted: true }
  }
}
