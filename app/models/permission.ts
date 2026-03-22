import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Permission extends BaseTenantModel {
  static table = 'permissions'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare code: string

  @column()
  declare description: string | null

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
