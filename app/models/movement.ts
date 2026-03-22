import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Movement extends BaseTenantModel {
  static table = 'movements'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'movement_type' })
  declare movementType: 'IN' | 'OUT' | 'TRANSFER' | 'ADJUST'

  @column({ columnName: 'inventory_stage' })
  declare inventoryStage: 'CONTEO' | 'RECONTEO_1' | 'RECONTEO_2'

  @column({ columnName: 'product_id' })
  declare productId: number

  @column({ columnName: 'warehouse_id' })
  declare warehouseId: number

  @column({ columnName: 'position_id' })
  declare positionId: number | null

  @column()
  declare quantity: number

  @column()
  declare reference: string | null

  @column()
  declare notes: string | null

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
