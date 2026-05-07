import vine from '@vinejs/vine'

export const createTenantValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(2),
    slug: vine.string().trim().minLength(2),
    isActive: vine.boolean().optional(),
  })
)

export const updateTenantValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(2).optional(),
    slug: vine.string().trim().minLength(2).optional(),
    isActive: vine.boolean().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)
