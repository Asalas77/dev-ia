import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createMovementValidator } from '#validators/inventory'

export default class MovementsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('movements').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createMovementValidator)

    const [movement] = await db
      .table('movements')
      .insert({
        tenant_id: tenantId,
        movement_type: payload.movementType,
        inventory_stage: payload.inventoryStage,
        product_id: payload.productId,
        warehouse_id: payload.warehouseId,
        position_id: payload.positionId ?? null,
        quantity: payload.quantity,
        reference: payload.reference ?? null,
        notes: payload.notes ?? null,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    const stockQuery = db
      .from('stocks')
      .where('tenant_id', tenantId)
      .where('warehouse_id', payload.warehouseId)
      .where('product_id', payload.productId)

    if (payload.positionId) stockQuery.where('position_id', payload.positionId)
    else stockQuery.whereNull('position_id')

    const existingStock = await stockQuery.first()

    const sign = payload.movementType === 'OUT' ? -1 : 1
    const delta = sign * Number(payload.quantity)

    if (!existingStock) {
      await db.table('stocks').insert({
        tenant_id: tenantId,
        warehouse_id: payload.warehouseId,
        position_id: payload.positionId ?? null,
        product_id: payload.productId,
        lot: null,
        quantity: delta,
        created_at: DateTime.utc().toSQL(),
      })
    } else {
      await db
        .from('stocks')
        .where('id', existingStock.id)
        .update({ quantity: Number(existingStock.quantity) + delta, updated_at: DateTime.utc().toSQL() })
    }

    return movement
  }
}
