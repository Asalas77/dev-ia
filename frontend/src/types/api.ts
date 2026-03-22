export type SelectOption = {
  label: string
  value: number | string
}

export type MenuItem = {
  id: number
  name: string
  icon: string | null
  path: string | null
  order_index: number
  permission_code: string | null
  submenus: Array<{
    id: number
    name: string
    path: string
    order_index: number
    permission_code: string | null
  }>
}

export type SessionUser = {
  id: number
  fullName: string | null
  email: string
}

export type SessionData = {
  accessToken: string
  refreshToken: string
  tenantId: number
  user: SessionUser
}

export type ResourceField = {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'toggle' | 'select' | 'multiselect'
  required?: boolean
  defaultValue?: string | number | boolean | null | Array<number | string>
  lookupKey?: string
  options?: SelectOption[]
  optionLabel?: string
  optionValue?: string
  hideInTable?: boolean
  createOnly?: boolean
  editOnly?: boolean
}

export type ResourceConfig = {
  title: string
  endpoint: string
  fields: ResourceField[]
  emptyRecord: () => Record<string, any>
  mapRowToForm?: (row: Record<string, any>) => Record<string, any>
  mapFormToPayload?: (form: Record<string, any>) => Record<string, any>
  loadEditRecord?: (id: number) => Promise<Record<string, any>>
  lookups?: Record<string, () => Promise<SelectOption[]>>
}
