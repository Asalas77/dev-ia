import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createWarehouseValidator } from '#validators/master_data'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class WarehousesController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('warehouses').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const warehouse = await db
      .from('warehouses')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .first()
    if (!warehouse) return response.notFound({ message: 'Warehouse not found' })
    return warehouse
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createWarehouseValidator)

    const [warehouse] = await db
      .table('warehouses')
      .insert({
        tenant_id: tenantId,
        name: payload.name,
        code: payload.code,
        center_id: payload.centerId ?? null,
        address: payload.address ?? null,
        is_active: payload.isActive ?? true,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return warehouse
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createWarehouseValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [warehouse] = await db
      .from('warehouses')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        name: payload.name,
        code: payload.code,
        center_id: payload.centerId ?? null,
        address: payload.address ?? null,
        is_active: payload.isActive ?? true,
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!warehouse) {
      return resolveOptimisticFailure({
        existsQuery: db.from('warehouses').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Warehouse',
      })
    }

    return warehouse
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db.from('warehouses').where('tenant_id', tenantId).where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'Warehouse not found' })
    return { deleted: true }
  }
}
