import vine from '@vinejs/vine'

export const createMovementValidator = vine.compile(
  vine.object({
    movementType: vine.enum(['IN', 'OUT', 'TRANSFER', 'ADJUST'] as const),
    inventoryStage: vine.enum(['CONTEO', 'RECONTEO_1', 'RECONTEO_2'] as const),
    productId: vine.number(),
    warehouseId: vine.number(),
    positionId: vine.number().optional(),
    quantity: vine.number(),
    reference: vine.string().trim().optional(),
    notes: vine.string().trim().optional(),
  })
)

export const createCountValidator = vine.compile(
  vine.object({
    warehouseId: vine.number(),
    type: vine.enum(['CIEGO', 'GUIADO'] as const),
    stage: vine.enum(['CONTEO', 'RECONTEO_1', 'RECONTEO_2'] as const),
    totalItems: vine.number().optional(),
  })
)

export const updateCountProgressValidator = vine.compile(
  vine.object({
    countedItems: vine.number(),
    totalItems: vine.number().optional(),
    status: vine.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).optional(),
    updatedAt: vine.string().trim().optional(),
  })
)
