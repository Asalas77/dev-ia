import db from '@adonisjs/lucid/services/db'
import hash from '@adonisjs/core/services/hash'
import type { HttpContext } from '@adonisjs/core/http'
import JwtService from '#services/jwt_service'
import { DateTime } from 'luxon'
import { loginValidator, logoutValidator, refreshValidator } from '#validators/auth'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const { email, password } = await request.validateUsing(loginValidator)

    const user = await db.from('users').where('tenant_id', tenantId).where('email', email).first()
    if (!user || !user.is_active) {
      return response.unauthorized({ message: 'Invalid credentials' })
    }

    const isValid = await hash.verify(user.password, password)
    if (!isValid) {
      return response.unauthorized({ message: 'Invalid credentials' })
    }

    const roleRows = await db.from('user_roles').where('tenant_id', tenantId).where('user_id', user.id)
    const roleIds = roleRows.map((row) => row.role_id as number)

    const claims = { sub: user.id, tenantId, email: user.email, roleIds }
    const accessToken = JwtService.signAccessToken(claims)
    const refreshToken = JwtService.signRefreshToken(claims)

    const refreshHash = await hash.make(refreshToken)
    await db.table('refresh_tokens').insert({
      tenant_id: tenantId,
      user_id: user.id,
      token_hash: refreshHash,
      expires_at: DateTime.utc().plus({ days: 30 }).toSQL(),
      created_at: DateTime.utc().toSQL(),
    })

    return { user: { id: user.id, fullName: user.full_name, email: user.email }, accessToken, refreshToken }
  }

  async refresh({ request, response }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const { refreshToken } = await request.validateUsing(refreshValidator)

    let payload: ReturnType<typeof JwtService.verifyRefreshToken>
    try {
      payload = JwtService.verifyRefreshToken(refreshToken)
    } catch {
      return response.unauthorized({ message: 'Invalid refresh token' })
    }

    if (payload.tenantId !== tenantId) {
      return response.unauthorized({ message: 'Tenant mismatch for refresh token' })
    }

    const tokens = await db
      .from('refresh_tokens')
      .where('tenant_id', tenantId)
      .where('user_id', payload.sub)
      .whereNull('revoked_at')
      .orderBy('id', 'desc')

    let matched = false
    for (const tokenRow of tokens) {
      if (await hash.verify(tokenRow.token_hash, refreshToken)) {
        matched = true
        break
      }
    }

    if (!matched) {
      return response.unauthorized({ message: 'Refresh token not recognized' })
    }

    const claims = {
      sub: payload.sub,
      tenantId,
      email: payload.email,
      roleIds: payload.roleIds,
    }

    const accessToken = JwtService.signAccessToken(claims)
    const newRefreshToken = JwtService.signRefreshToken(claims)

    await db
      .from('refresh_tokens')
      .where('tenant_id', tenantId)
      .where('user_id', payload.sub)
      .whereNull('revoked_at')
      .update({ revoked_at: DateTime.utc().toSQL(), updated_at: DateTime.utc().toSQL() })

    const refreshHash = await hash.make(newRefreshToken)
    await db.table('refresh_tokens').insert({
      tenant_id: tenantId,
      user_id: payload.sub,
      token_hash: refreshHash,
      expires_at: DateTime.utc().plus({ days: 30 }).toSQL(),
      created_at: DateTime.utc().toSQL(),
    })

    return { accessToken, refreshToken: newRefreshToken }
  }

  async logout({ request }: HttpContext) {
    const tenantId = (request.ctx as any).tenantId as number
    const authUser = (request.ctx as any).authUser
    const { refreshToken } = await request.validateUsing(logoutValidator)

    if (refreshToken) {
      const tokens = await db
        .from('refresh_tokens')
        .where('tenant_id', tenantId)
        .where('user_id', authUser.sub)
        .whereNull('revoked_at')

      for (const tokenRow of tokens) {
        if (await hash.verify(tokenRow.token_hash, refreshToken)) {
          await db
            .from('refresh_tokens')
            .where('id', tokenRow.id)
            .update({ revoked_at: DateTime.utc().toSQL(), updated_at: DateTime.utc().toSQL() })
          break
        }
      }
    } else {
      await db
        .from('refresh_tokens')
        .where('tenant_id', tenantId)
        .where('user_id', authUser.sub)
        .whereNull('revoked_at')
        .update({ revoked_at: DateTime.utc().toSQL(), updated_at: DateTime.utc().toSQL() })
    }

    return { message: 'Logged out successfully' }
  }
}
