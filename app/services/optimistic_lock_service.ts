import type { HttpContext } from '@adonisjs/core/http'

type ResolveFailureOptions = {
  existsQuery: any
  response: HttpContext['response']
  resourceName: string
}

export function getExpectedUpdatedAt(request: HttpContext['request']) {
  const fromBody = request.input('updatedAt') ?? request.input('updated_at')
  const fromHeader = request.header('if-unmodified-since')
  const value = fromBody ?? fromHeader

  if (value === undefined || value === null) {
    return null
  }

  const normalized = String(value).trim()
  return normalized.length ? normalized : null
}

export function rejectMissingVersion(response: HttpContext['response']) {
  return response.status(428).send({
    message: 'Missing concurrency token. Send updatedAt in payload or If-Unmodified-Since header',
    code: 'OPTIMISTIC_LOCK_REQUIRED',
  })
}

export async function resolveOptimisticFailure({
  existsQuery,
  response,
  resourceName,
}: ResolveFailureOptions) {
  const existing = await existsQuery.first()

  if (!existing) {
    return response.notFound({ message: `${resourceName} not found` })
  }

  return response.status(409).send({
    message: `${resourceName} was modified by another request. Reload and retry`,
    code: 'OPTIMISTIC_LOCK_CONFLICT',
  })
}
