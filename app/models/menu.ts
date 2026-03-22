import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Menu extends BaseTenantModel {
  static table = 'menus'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare icon: string | null

  @column()
  declare path: string | null

  @column({ columnName: 'order_index' })
  declare orderIndex: number

  @column({ columnName: 'permission_code' })
  declare permissionCode: string | null

  @column({ columnName: 'feature_enabled' })
  declare featureEnabled: boolean

  @column({ columnName: 'is_active' })
  declare isActive: boolean

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
