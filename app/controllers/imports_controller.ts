import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'
import { createImportValidator } from '#validators/imports'
import { enqueueImport } from '#services/import_queue_service'

export default class ImportsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('imports').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async store({ request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const authUser = (request.ctx as any).authUser
    const payload = await request.validateUsing(createImportValidator)

    const file = request.file('file', {
      extnames: ['xlsx', 'xls'],
      size: '20mb',
    })

    if (!file) {
      return response.badRequest({ message: 'Excel file is required' })
    }

    const uploadsPath = app.makePath('tmp', 'imports')
    await file.move(uploadsPath)

    if (!file.filePath) {
      return response.badRequest({ message: 'File upload failed' })
    }

    const [importRow] = await db
      .table('imports')
      .insert({
        tenant_id: tenantId,
        type: payload.type,
        file_name: file.clientName,
        storage_path: file.filePath,
        requested_by: authUser.sub,
        status: 'QUEUED',
        processed_rows: 0,
        failed_rows: 0,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    await enqueueImport(importRow.id, tenantId)

    return importRow
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const row = await db.from('imports').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!row) return response.notFound({ message: 'Import not found' })
    return row
  }
}
