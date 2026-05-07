import vine from '@vinejs/vine'

export const createUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim().minLength(2).optional(),
    email: vine.string().email().trim(),
    password: vine.string().minLength(8),
    accountId: vine.number().optional(),
    centerId: vine.number().optional(),
    roleIds: vine.array(vine.number()).optional(),
    isActive: vine.boolean().optional(),
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim().minLength(2).optional(),
    email: vine.string().email().trim().optional(),
    password: vine.string().minLength(8).optional(),
    accountId: vine.number().optional(),
    centerId: vine.number().optional(),
    roleIds: vine.array(vine.number()).optional(),
    isActive: vine.boolean().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)
