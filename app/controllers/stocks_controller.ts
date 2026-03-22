import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'

export default class StocksController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number

    const warehouseId = request.input('warehouseId')
    const productId = request.input('productId')
    const positionId = request.input('positionId')

    const query = db.from('stocks').where('tenant_id', tenantId)

    if (warehouseId) query.where('warehouse_id', Number(warehouseId))
    if (productId) query.where('product_id', Number(productId))
    if (positionId) query.where('position_id', Number(positionId))

    return query.orderBy('id', 'desc')
  }
}
