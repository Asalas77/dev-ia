import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class InventoryCount extends BaseTenantModel {
  static table = 'counts'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'warehouse_id' })
  declare warehouseId: number

  @column()
  declare type: 'CIEGO' | 'GUIADO'

  @column()
  declare stage: 'CONTEO' | 'RECONTEO_1' | 'RECONTEO_2'

  @column({ columnName: 'total_items' })
  declare totalItems: number

  @column({ columnName: 'counted_items' })
  declare countedItems: number

  @column()
  declare status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'

  @column.dateTime({ columnName: 'started_at' })
  declare startedAt: DateTime | null

  @column.dateTime({ columnName: 'finished_at' })
  declare finishedAt: DateTime | null

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
