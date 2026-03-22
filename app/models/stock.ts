import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Stock extends BaseTenantModel {
  static table = 'stocks'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'warehouse_id' })
  declare warehouseId: number

  @column({ columnName: 'position_id' })
  declare positionId: number | null

  @column({ columnName: 'product_id' })
  declare productId: number

  @column()
  declare lot: string | null

  @column()
  declare quantity: number

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
