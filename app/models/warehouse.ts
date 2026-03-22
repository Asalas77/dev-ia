import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Warehouse extends BaseTenantModel {
  static table = 'warehouses'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'center_id' })
  declare centerId: number | null

  @column()
  declare name: string

  @column()
  declare code: string

  @column()
  declare address: string | null

  @column({ columnName: 'is_active' })
  declare isActive: boolean

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
