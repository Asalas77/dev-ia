import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import BaseTenantModel from '#models/base_tenant_model'

export default class InventoryImport extends BaseTenantModel {
  static table = 'imports'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare type: string

  @column({ columnName: 'file_name' })
  declare fileName: string

  @column({ columnName: 'storage_path' })
  declare storagePath: string | null

  @column({ columnName: 'requested_by' })
  declare requestedBy: number | null

  @column()
  declare status: 'QUEUED' | 'PROCESSING' | 'DONE' | 'FAILED'

  @column({ columnName: 'processed_rows' })
  declare processedRows: number

  @column({ columnName: 'failed_rows' })
  declare failedRows: number

  @column({ columnName: 'error_message' })
  declare errorMessage: string | null

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null
}
