import db from '@adonisjs/lucid/services/db'

export default class TenantCrudService {
  static list(table: string, tenantId: number) {
    return db.from(table).where('tenant_id', tenantId).orderBy('id', 'desc')
  }

  static find(table: string, tenantId: number, id: number) {
    return db.from(table).where('tenant_id', tenantId).where('id', id).first()
  }

  static create(table: string, tenantId: number, payload: Record<string, any>) {
    return db.table(table).insert({ ...payload, tenant_id: tenantId }).returning('*')
  }

  static update(table: string, tenantId: number, id: number, payload: Record<string, any>) {
    return db
      .from(table)
      .where('tenant_id', tenantId)
      .where('id', id)
      .update({ ...payload, updated_at: db.rawQuery('now()').knexQuery })
      .returning('*')
  }

  static destroy(table: string, tenantId: number, id: number) {
    return db.from(table).where('tenant_id', tenantId).where('id', id).delete()
  }
}
