import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tenants'

  private tenantScopedTables = [
    'accounts',
    'centers',
    'roles',
    'permissions',
    'role_permissions',
    'users',
    'user_roles',
    'menus',
    'submenus',
    'warehouses',
    'positions',
    'products',
    'stocks',
    'movements',
    'counts',
    'imports',
    'refresh_tokens',
    'audit_logs',
  ]

  async up() {
    this.schema.createTable('tenants', (table) => {
      table.bigIncrements('id').primary()
      table.string('name', 150).notNullable()
      table.string('slug', 150).notNullable().unique()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('accounts', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('name', 150).notNullable()
      table.string('code', 50).notNullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'code'])
    })

    this.schema.createTable('centers', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('account_id').unsigned().nullable().references('id').inTable('accounts').onDelete('SET NULL')
      table.string('name', 150).notNullable()
      table.string('code', 50).notNullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'code'])
    })

    this.schema.createTable('roles', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('name', 100).notNullable()
      table.string('code', 100).notNullable()
      table.string('description', 255).nullable()
      table.boolean('is_system').notNullable().defaultTo(false)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'code'])
    })

    this.schema.createTable('permissions', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('name', 150).notNullable()
      table.string('code', 150).notNullable()
      table.string('description', 255).nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'code'])
    })

    this.schema.createTable('role_permissions', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('role_id').unsigned().notNullable().references('id').inTable('roles').onDelete('CASCADE')
      table.bigInteger('permission_id').unsigned().notNullable().references('id').inTable('permissions').onDelete('CASCADE')
      table.timestamp('created_at').notNullable()
      table.unique(['tenant_id', 'role_id', 'permission_id'])
    })

    this.schema.createTable('users', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('account_id').unsigned().nullable().references('id').inTable('accounts').onDelete('SET NULL')
      table.bigInteger('center_id').unsigned().nullable().references('id').inTable('centers').onDelete('SET NULL')
      table.string('full_name', 150).nullable()
      table.string('email', 254).notNullable()
      table.string('password').notNullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'email'])
    })

    this.schema.createTable('user_roles', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.bigInteger('role_id').unsigned().notNullable().references('id').inTable('roles').onDelete('CASCADE')
      table.timestamp('created_at').notNullable()
      table.unique(['tenant_id', 'user_id', 'role_id'])
    })

    this.schema.createTable('menus', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('name', 120).notNullable()
      table.string('icon', 60).nullable()
      table.string('path', 255).nullable()
      table.integer('order_index').notNullable().defaultTo(0)
      table.string('permission_code', 150).nullable()
      table.boolean('feature_enabled').notNullable().defaultTo(true)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('submenus', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('menu_id').unsigned().notNullable().references('id').inTable('menus').onDelete('CASCADE')
      table.string('name', 120).notNullable()
      table.string('path', 255).notNullable()
      table.integer('order_index').notNullable().defaultTo(0)
      table.string('permission_code', 150).nullable()
      table.boolean('feature_enabled').notNullable().defaultTo(true)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('warehouses', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('center_id').unsigned().nullable().references('id').inTable('centers').onDelete('SET NULL')
      table.string('name', 150).notNullable()
      table.string('code', 60).notNullable()
      table.string('address', 255).nullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'code'])
    })

    this.schema.createTable('positions', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('warehouse_id').unsigned().notNullable().references('id').inTable('warehouses').onDelete('CASCADE')
      table.string('code', 80).notNullable()
      table.string('description', 255).nullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'warehouse_id', 'code'])
    })

    this.schema.createTable('products', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('sku', 120).notNullable()
      table.string('name', 200).notNullable()
      table.string('description', 255).nullable()
      table.string('uom', 40).nullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'sku'])
    })

    this.schema.createTable('stocks', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('warehouse_id').unsigned().notNullable().references('id').inTable('warehouses')
      table.bigInteger('position_id').unsigned().nullable().references('id').inTable('positions').onDelete('SET NULL')
      table.bigInteger('product_id').unsigned().notNullable().references('id').inTable('products')
      table.string('lot', 120).nullable()
      table.decimal('quantity', 14, 3).notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['tenant_id', 'warehouse_id', 'position_id', 'product_id', 'lot'])
    })

    this.schema.createTable('movements', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table
        .enum('movement_type', ['IN', 'OUT', 'TRANSFER', 'ADJUST'], { useNative: true, enumName: 'movement_type_enum' })
        .notNullable()
      table
        .enum('inventory_stage', ['CONTEO', 'RECONTEO_1', 'RECONTEO_2'], {
          useNative: true,
          enumName: 'inventory_stage_enum',
        })
        .notNullable()
      table.bigInteger('product_id').unsigned().notNullable().references('id').inTable('products')
      table.bigInteger('warehouse_id').unsigned().notNullable().references('id').inTable('warehouses')
      table.bigInteger('position_id').unsigned().nullable().references('id').inTable('positions').onDelete('SET NULL')
      table.decimal('quantity', 14, 3).notNullable()
      table.string('reference', 120).nullable()
      table.text('notes').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('counts', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('warehouse_id').unsigned().notNullable().references('id').inTable('warehouses')
      table
        .enum('type', ['CIEGO', 'GUIADO'], { useNative: true, enumName: 'count_type_enum' })
        .notNullable()
      table
        .enum('stage', ['CONTEO', 'RECONTEO_1', 'RECONTEO_2'], { useNative: true, enumName: 'count_stage_enum' })
        .notNullable()
      table.integer('total_items').notNullable().defaultTo(0)
      table.integer('counted_items').notNullable().defaultTo(0)
      table
        .enum('status', ['PENDING', 'IN_PROGRESS', 'COMPLETED'], { useNative: true, enumName: 'count_status_enum' })
        .notNullable()
        .defaultTo('PENDING')
      table.timestamp('started_at').nullable()
      table.timestamp('finished_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('imports', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.string('type', 60).notNullable()
      table.string('file_name', 255).notNullable()
      table.string('storage_path', 255).nullable()
      table.bigInteger('requested_by').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL')
      table
        .enum('status', ['QUEUED', 'PROCESSING', 'DONE', 'FAILED'], { useNative: true, enumName: 'import_status_enum' })
        .notNullable()
        .defaultTo('QUEUED')
      table.integer('processed_rows').notNullable().defaultTo(0)
      table.integer('failed_rows').notNullable().defaultTo(0)
      table.text('error_message').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('refresh_tokens', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.text('token_hash').notNullable()
      table.timestamp('expires_at').notNullable()
      table.timestamp('revoked_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('audit_logs', (table) => {
      table.bigIncrements('id').primary()
      table.bigInteger('tenant_id').unsigned().notNullable().references('id').inTable('tenants')
      table.bigInteger('user_id').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL')
      table.string('action', 120).notNullable()
      table.string('entity', 120).notNullable()
      table.string('entity_id', 120).nullable()
      table.jsonb('metadata').nullable()
      table.timestamp('created_at').notNullable()
    })

    this.defer(async () => {
      for (const tableName of this.tenantScopedTables) {
        await this.db.rawQuery(`ALTER TABLE ${tableName} ENABLE ROW LEVEL SECURITY`)
        await this.db.rawQuery(`ALTER TABLE ${tableName} FORCE ROW LEVEL SECURITY`)
        await this.db.rawQuery(`
          CREATE POLICY ${tableName}_tenant_policy
          ON ${tableName}
          USING (tenant_id = NULLIF(current_setting('app.current_tenant', true), '')::bigint)
          WITH CHECK (tenant_id = NULLIF(current_setting('app.current_tenant', true), '')::bigint)
        `)
      }
    })
  }

  async down() {
    for (const tableName of [...this.tenantScopedTables].reverse()) {
      await this.db.rawQuery(`DROP POLICY IF EXISTS ${tableName}_tenant_policy ON ${tableName}`)
      await this.db.rawQuery(`ALTER TABLE IF EXISTS ${tableName} DISABLE ROW LEVEL SECURITY`)
      this.schema.dropTable(tableName)
    }

    this.schema.dropTable('tenants')

    await this.db.rawQuery('DROP TYPE IF EXISTS movement_type_enum')
    await this.db.rawQuery('DROP TYPE IF EXISTS inventory_stage_enum')
    await this.db.rawQuery('DROP TYPE IF EXISTS count_type_enum')
    await this.db.rawQuery('DROP TYPE IF EXISTS count_stage_enum')
    await this.db.rawQuery('DROP TYPE IF EXISTS count_status_enum')
    await this.db.rawQuery('DROP TYPE IF EXISTS import_status_enum')
  }
}
