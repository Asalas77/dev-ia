import User from '#models/user'
import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { createUserValidator, updateUserValidator } from '#validators/user_management'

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
    const user = await User.query().where('tenant_id', tenantId).where('id', Number(params.id)).first()

    if (!user) return response.notFound({ message: 'User not found' })

    if (payload.fullName !== undefined) user.fullName = payload.fullName
    if (payload.email !== undefined) user.email = payload.email
    if (payload.password !== undefined) user.password = payload.password
    if (payload.accountId !== undefined) user.accountId = payload.accountId
    if (payload.centerId !== undefined) user.centerId = payload.centerId
    if (payload.isActive !== undefined) user.isActive = payload.isActive
    await user.save()

    if (payload.roleIds) {
      await db.from('user_roles').where('tenant_id', tenantId).where('user_id', user.id).delete()
      if (payload.roleIds.length) {
        await db.table('user_roles').multiInsert(
          payload.roleIds.map((roleId) => ({
            tenant_id: tenantId,
            user_id: user.id,
            role_id: roleId,
            created_at: user.createdAt.toSQL(),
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
