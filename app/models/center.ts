import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Center extends BaseTenantModel {
  static table = 'centers'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'account_id' })
  declare accountId: number | null

  @column()
  declare name: string

  @column()
  declare code: string

  @column({ columnName: 'is_active' })
  declare isActive: boolean

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
