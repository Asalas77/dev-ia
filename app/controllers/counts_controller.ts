import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createCountValidator, updateCountProgressValidator } from '#validators/inventory'
import countProgressStream from '#services/count_progress_stream'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class CountsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('counts').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createCountValidator)

    const [count] = await db
      .table('counts')
      .insert({
        tenant_id: tenantId,
        warehouse_id: payload.warehouseId,
        type: payload.type,
        stage: payload.stage,
        total_items: payload.totalItems ?? 0,
        counted_items: 0,
        status: 'PENDING',
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return count
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const count = await db.from('counts').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!count) return response.notFound({ message: 'Count not found' })
    return count
  }

  async updateProgress({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(updateCountProgressValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [count] = await db
      .from('counts')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        counted_items: payload.countedItems,
        ...(payload.totalItems !== undefined ? { total_items: payload.totalItems } : {}),
        ...(payload.status ? { status: payload.status } : {}),
        ...(payload.status === 'IN_PROGRESS' ? { started_at: DateTime.utc().toSQL() } : {}),
        ...(payload.status === 'COMPLETED' ? { finished_at: DateTime.utc().toSQL() } : {}),
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!count) {
      return resolveOptimisticFailure({
        existsQuery: db.from('counts').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Count',
      })
    }

    const progress = count.total_items > 0 ? (count.counted_items / count.total_items) * 100 : 0
    countProgressStream.publish(count.id, {
      countId: count.id,
      countedItems: count.counted_items,
      totalItems: count.total_items,
      progress,
      status: count.status,
    })

    return count
  }

  async progress({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const count = await db.from('counts').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!count) return response.notFound({ message: 'Count not found' })

    const progress = count.total_items > 0 ? (count.counted_items / count.total_items) * 100 : 0
    return {
      countId: count.id,
      countedItems: count.counted_items,
      totalItems: count.total_items,
      progress,
      status: count.status,
    }
  }

  async stream({ params, response }: HttpContext) {
    const countId = Number(params.id)

    response.response.setHeader('Content-Type', 'text/event-stream')
    response.response.setHeader('Cache-Control', 'no-cache')
    response.response.setHeader('Connection', 'keep-alive')
    response.response.flushHeaders()

    const writeEvent = (event: string, data: Record<string, any>) => {
      response.response.write(`event: ${event}\n`)
      response.response.write(`data: ${JSON.stringify(data)}\n\n`)
    }

    writeEvent('connected', { countId })

    const unsubscribe = countProgressStream.subscribe(countId, (payload) => {
      writeEvent('progress', payload)
    })

    const heartbeat = setInterval(() => {
      response.response.write(': keep-alive\n\n')
    }, 15000)

    response.response.on('close', () => {
      clearInterval(heartbeat)
      unsubscribe()
      response.response.end()
    })
  }
}
