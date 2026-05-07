import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createTenantValidator, updateTenantValidator } from '#validators/tenant'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class TenantsController {
  async index() {
    return db.from('tenants').orderBy('id', 'desc')
  }

  async show({ params, response }: HttpContext) {
    const tenant = await db.from('tenants').where('id', Number(params.id)).first()
    if (!tenant) return response.notFound({ message: 'Tenant not found' })
    return tenant
  }

  async store({ request }: HttpContext) {
    const payload = await request.validateUsing(createTenantValidator)
    const [tenant] = await db
      .table('tenants')
      .insert({
        name: payload.name,
        slug: payload.slug,
        is_active: payload.isActive ?? true,
        created_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    return tenant
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(updateTenantValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const [tenant] = await db
      .from('tenants')
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update({
        ...(payload.name !== undefined ? { name: payload.name } : {}),
        ...(payload.slug !== undefined ? { slug: payload.slug } : {}),
        ...(payload.isActive !== undefined ? { is_active: payload.isActive } : {}),
        updated_at: DateTime.utc().toSQL(),
      })
      .returning('*')

    if (!tenant) {
      return resolveOptimisticFailure({
        existsQuery: db.from('tenants').where('id', Number(params.id)),
        response,
        resourceName: 'Tenant',
      })
    }

    return tenant
  }

  async destroy({ params, response }: HttpContext) {
    const rows = await db.from('tenants').where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'Tenant not found' })
    return { deleted: true }
  }
}
