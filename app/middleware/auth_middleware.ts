import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import JwtService from '#services/jwt_service'

/**
 * Auth middleware is used authenticate HTTP requests and deny
 * access to unauthenticated users.
 */
export default class AuthMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const authHeader = ctx.request.header('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ctx.response.unauthorized({ message: 'Missing bearer token' })
    }

    try {
      const token = authHeader.slice('Bearer '.length)
      const payload = JwtService.verifyAccessToken(token)
      ;(ctx as any).authUser = payload
      return next()
    } catch {
      return ctx.response.unauthorized({ message: 'Invalid or expired token' })
    }
  }
}
