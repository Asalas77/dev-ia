import User from '#models/user'
import db from '@adonisjs/lucid/services/db'
import hash from '@adonisjs/core/services/hash'
import type { HttpContext } from '@adonisjs/core/http'
import { createUserValidator, updateUserValidator } from '#validators/user_management'
import {
  getExpectedUpdatedAt,
  rejectMissingVersion,
  resolveOptimisticFailure,
} from '#services/optimistic_lock_service'

export default class UsersController {
  async index({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    return db.from('users').where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  async show({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const user = await db.from('users').where('tenant_id', tenantId).where('id', Number(params.id)).first()
    if (!user) return response.notFound({ message: 'User not found' })
    return user
  }

  async store({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(createUserValidator)

    const user = await User.create({
      tenantId,
      fullName: payload.fullName ?? null,
      email: payload.email,
      password: payload.password,
      accountId: payload.accountId ?? null,
      centerId: payload.centerId ?? null,
      isActive: payload.isActive ?? true,
    })

    if (payload.roleIds?.length) {
      await db.table('user_roles').multiInsert(
        payload.roleIds.map((roleId) => ({
          tenant_id: tenantId,
          user_id: user.id,
          role_id: roleId,
          created_at: user.createdAt.toSQL(),
        }))
      )
    }

    return user
  }

  async update({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const payload = await request.validateUsing(updateUserValidator)
    const expectedUpdatedAt = getExpectedUpdatedAt(request)
    if (!expectedUpdatedAt) return rejectMissingVersion(response)

    const now = new Date().toISOString()
    const updatePayload: Record<string, any> = {
      updated_at: now,
    }

    if (payload.fullName !== undefined) updatePayload.full_name = payload.fullName
    if (payload.email !== undefined) updatePayload.email = payload.email
    if (payload.password !== undefined) updatePayload.password = await hash.make(payload.password)
    if (payload.accountId !== undefined) updatePayload.account_id = payload.accountId
    if (payload.centerId !== undefined) updatePayload.center_id = payload.centerId
    if (payload.isActive !== undefined) updatePayload.is_active = payload.isActive

    const [user] = await db
      .from('users')
      .where('tenant_id', tenantId)
      .where('id', Number(params.id))
      .whereRaw('COALESCE(updated_at, created_at) = ?', [expectedUpdatedAt])
      .update(updatePayload)
      .returning('*')

    if (!user) {
      return resolveOptimisticFailure({
        existsQuery: db.from('users').where('tenant_id', tenantId).where('id', Number(params.id)),
        response,
        resourceName: 'User',
      })
    }

    if (payload.roleIds) {
      await db.from('user_roles').where('tenant_id', tenantId).where('user_id', Number(user.id)).delete()
      if (payload.roleIds.length) {
        await db.table('user_roles').multiInsert(
          payload.roleIds.map((roleId) => ({
            tenant_id: tenantId,
            user_id: Number(user.id),
            role_id: roleId,
            created_at: now,
          }))
        )
      }
    }

    return user
  }

  async destroy({ params, request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const rows = await db.from('users').where('tenant_id', tenantId).where('id', Number(params.id)).delete()
    if (!rows) return response.notFound({ message: 'User not found' })
    return { deleted: true }
  }
}
