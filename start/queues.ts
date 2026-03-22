import app from '@adonisjs/core/services/app'
import { startImportWorker } from '#services/import_queue_service'

if (app.inDev || app.inProduction) {
  startImportWorker()
}
