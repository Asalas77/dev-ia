import limiter from '@adonisjs/limiter/services/main'

export const throttle = limiter.define('global', (ctx) => {
  const tenantId = (ctx as any).tenantId ?? 'public'
  const clientKey = `${tenantId}:${ctx.request.ip()}`

  return limiter.allowRequests(120).every('1 minute').usingKey(clientKey)
})
