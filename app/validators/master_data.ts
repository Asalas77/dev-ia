import vine from '@vinejs/vine'

export const createRoleValidator = vine.compile(
  vine.object({
    name: vine.string().trim(),
    code: vine.string().trim(),
    description: vine.string().trim().optional(),
    isSystem: vine.boolean().optional(),
    permissionIds: vine.array(vine.number()).optional(),
    updatedAt: vine.string().trim().optional(),
  })
)

export const createPermissionValidator = vine.compile(
  vine.object({
    name: vine.string().trim(),
    code: vine.string().trim(),
    description: vine.string().trim().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)

export const createWarehouseValidator = vine.compile(
  vine.object({
    name: vine.string().trim(),
    code: vine.string().trim(),
    centerId: vine.number().optional(),
    address: vine.string().trim().optional(),
    isActive: vine.boolean().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)

export const createPositionValidator = vine.compile(
  vine.object({
    warehouseId: vine.number(),
    code: vine.string().trim(),
    description: vine.string().trim().optional(),
    isActive: vine.boolean().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)

export const createProductValidator = vine.compile(
  vine.object({
    sku: vine.string().trim(),
    name: vine.string().trim(),
    description: vine.string().trim().optional(),
    uom: vine.string().trim().optional(),
    isActive: vine.boolean().optional(),
    updatedAt: vine.string().trim().optional(),
  })
)
