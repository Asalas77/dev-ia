import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class Role extends BaseTenantModel {
  static table = 'roles'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare code: string

  @column()
  declare description: string | null

  @column({ columnName: 'is_system' })
  declare isSystem: boolean

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
