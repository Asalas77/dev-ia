import vine from '@vinejs/vine'

export const createImportValidator = vine.compile(
  vine.object({
    type: vine.enum(['PRODUCTS', 'LOTS', 'POSITIONS', 'INITIAL_STOCK'] as const),
  })
)
