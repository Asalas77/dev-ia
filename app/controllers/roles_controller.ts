import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createRoleValidator } from '#validators/master_data'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class RolesController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('roles').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createRoleValidator)

    const [role] = await db
      .table('roles')
      .insert({
        tenant_id: tenantId,
        name: payload.name,
        code: payload.code,
        description: payload.description ?? null,
        is_system: payload.isSystem ?? false,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (payload.permissionIds?.length) {
      await db.table('role_permissions').multiInsert(
        payload.permissionIds.map((permissionId) => ({
          tenant_id: tenantId,
          role_id: role.id,
          permission_id: permissionId,
          created_at: DateTime.utc().toSQL(),
        }))
      )
    }

    return role
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const role = await db.from('roles').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!role) return response.notFound({ message: 'Role not found' })

    const permissions = await db
      .from('role_permissions as rp')
      .innerJoin('permissions as p', 'p.id', 'rp.permission_id')
      .where('rp.tenant_id', tenantId)
      .where('rp.role_id', role.id)
      .select('p.*')

    return { ...role, permissions }
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createRoleValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [role] = await db
      .from('roles')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        name: payload.name,
        code: payload.code,
        description: payload.description ?? null,
        is_system: payload.isSystem ?? false,
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!role) {
      return resolveOptimisticFailure({
        existsQuery: db.from('roles').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'Role',
      })
    }

    if (payload.permissionIds) {
      await db.from('role_permissions').where('tenant_id', tenantId).where('role_id', role.id).delete()
      if (payload.permissionIds.length) {
        await db.table('role_permissions').multiInsert(
          payload.permissionIds.map((permissionId) => ({
            tenant_id: tenantId,
            role_id: role.id,
            permission_id: permissionId,
            created_at: DateTime.utc().toSQL(),
          }))
        )
      }
    }

    return role
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db.from('roles').where('tenant_id', tenantId).where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'Role not found' })
    return { deleted: true }
  }
}
