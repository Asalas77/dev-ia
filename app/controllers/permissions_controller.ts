import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createPermissionValidator } from '#validators/master_data'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class PermissionsController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('permissions').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const permission = await db
      .from('permissions')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .first()
    if (!permission) return response.notFound({ message: 'Permission not found' })
    return permission
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createPermissionValidator)

    const [permission] = await db
      .table('permissions')
      .insert({
        tenant_id: tenantId,
        name: payload.name,
        code: payload.code,
        description: payload.description ?? null,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return permission
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createPermissionValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [permission] = await db
      .from('permissions')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        name: payload.name,
        code: payload.code,
        description: payload.description ?? null,
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!permission) {
      return resolveOptimisticFailure({
        existsQuery: db.from('permissions').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Permission',
      })
    }

    return permission
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db
      .from('permissions')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .delete()
    if (!rows) return response.notFound({ message: 'Permission not found' })
    return { deleted: true }
  }
}
