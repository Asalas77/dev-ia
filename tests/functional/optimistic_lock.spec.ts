import { randomUUID } from 'node:crypto'
import { test } from '@japa/runner'

test.group('Optimistic lock', () => {
  test('returns 428 without version token and 409 with stale token', async ({ client }) => {
    const tenantId = '1'

    const loginResponse = await client.post('/api/v1/auth/login').header('x-tenant-id', tenantId).json({
      email: 'admin@inventory.local',
      password: 'Admin123!',
    })

    loginResponse.assertStatus(200)
    const loginBody = loginResponse.body() as {
      accessToken: string
    }

    const authHeaders = {
      authorization: `Bearer ${loginBody.accessToken}`,
      'x-tenant-id': tenantId,
    }

    const code = `test-opt-${randomUUID().slice(0, 8)}`

    const createResponse = await client.post('/api/v1/permissions').headers(authHeaders).json({
      name: 'Permission optimistic lock',
      code,
      description: 'Created by functional test',
    })

    createResponse.assertStatus(200)

    const created = createResponse.body() as {
      id: number
      name: string
      code: string
      description: string | null
      updated_at: string | null
      created_at: string
    }

    const resourceId = created.id

    try {
      const missingTokenResponse = await client
        .put(`/api/v1/permissions/${resourceId}`)
        .headers(authHeaders)
        .json({
          name: created.name,
          code: created.code,
          description: created.description,
        })

      missingTokenResponse.assertStatus(428)

      const staleTokenResponse = await client
        .put(`/api/v1/permissions/${resourceId}`)
        .headers(authHeaders)
        .json({
          name: created.name,
          code: created.code,
          description: created.description,
          updatedAt: '2000-01-01T00:00:00.000Z',
        })

      staleTokenResponse.assertStatus(409)

      const validToken = created.updated_at ?? created.created_at
      const validTokenResponse = await client
        .put(`/api/v1/permissions/${resourceId}`)
        .headers(authHeaders)
        .json({
          name: `${created.name} updated`,
          code: created.code,
          description: created.description,
          updatedAt: validToken,
        })

      validTokenResponse.assertStatus(200)
    } finally {
      await client.delete(`/api/v1/permissions/${resourceId}`).headers(authHeaders)
    }
  })
})
