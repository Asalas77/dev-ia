import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class BaseTenantModel extends BaseModel {
  @column({ columnName: 'tenant_id' })
  declare tenantId: number
}
