import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createProductValidator } from '#validators/master_data'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class ProductsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('products').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const product = await db.from('products').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!product) return response.notFound({ message: 'Product not found' })
    return product
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createProductValidator)

    const [product] = await db
      .table('products')
      .insert({
        tenant_id: tenantId,
        sku: payload.sku,
        name: payload.name,
        description: payload.description ?? null,
        uom: payload.uom ?? null,
        is_active: payload.isActive ?? true,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return product
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createProductValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [product] = await db
      .from('products')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        sku: payload.sku,
        name: payload.name,
        description: payload.description ?? null,
        uom: payload.uom ?? null,
        is_active: payload.isActive ?? true,
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!product) {
      return resolveOptimisticFailure({
        existsQuery: db.from('products').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Product',
      })
    }

    return product
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db.from('products').where('tenant_id', tenantId).where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'Product not found' })
    return { deleted: true }
  }
}
