import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import { Queue, Worker } from 'bullmq'
import XLSX from 'xlsx'

const connection = {
  host: env.get('REDIS_HOST'),
  port: env.get('REDIS_PORT'),
  password: env.get('REDIS_PASSWORD') || undefined,
  maxRetriesPerRequest: null,
}

const importQueue = new Queue('imports', { connection })

export async function enqueueImport(importId: number, tenantId: number) {
  await importQueue.add('process_excel_import', { importId, tenantId })
}

export function startImportWorker() {
  const worker = new Worker(
    'imports',
    async (job) => {
      const { importId, tenantId } = job.data as { importId: number; tenantId: number }

      await db
        .from('imports')
        .where('tenant_id', tenantId)
        .where('id', importId)
        .update({ status: 'PROCESSING', updated_at: db.rawQuery('now()').knexQuery })

      const item = await db
        .from('imports')
        .where('tenant_id', tenantId)
        .where('id', importId)
        .first()

      if (!item?.storage_path) {
        throw new Error('Import file path not found')
      }

      const workbook = XLSX.readFile(item.storage_path)
      const sheetName = workbook.SheetNames[0]
      const rows = XLSX.utils.sheet_to_json<Record<string, any>>(workbook.Sheets[sheetName], {
        defval: null,
      })

      await db
        .from('imports')
        .where('tenant_id', tenantId)
        .where('id', importId)
        .update({
          status: 'DONE',
          processed_rows: rows.length,
          failed_rows: 0,
          updated_at: db.rawQuery('now()').knexQuery,
        })
    },
    { connection }
  )

  worker.on('failed', async (job, error) => {
    if (!job) return

    const { importId, tenantId } = job.data as { importId: number; tenantId: number }
    await db
      .from('imports')
      .where('tenant_id', tenantId)
      .where('id', importId)
      .update({
        status: 'FAILED',
        error_message: error.message,
        updated_at: db.rawQuery('now()').knexQuery,
      })
  })
}
