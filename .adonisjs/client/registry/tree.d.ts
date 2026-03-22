/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    refresh: typeof routes['auth.refresh']
    logout: typeof routes['auth.logout']
  }
  uiMenu: {
    index: typeof routes['ui_menu.index']
  }
  tenants: {
    index: typeof routes['tenants.index']
    store: typeof routes['tenants.store']
    show: typeof routes['tenants.show']
    update: typeof routes['tenants.update']
    destroy: typeof routes['tenants.destroy']
  }
  users: {
    index: typeof routes['users.index']
    store: typeof routes['users.store']
    show: typeof routes['users.show']
    update: typeof routes['users.update']
    destroy: typeof routes['users.destroy']
  }
  roles: {
    index: typeof routes['roles.index']
    store: typeof routes['roles.store']
    show: typeof routes['roles.show']
    update: typeof routes['roles.update']
    destroy: typeof routes['roles.destroy']
  }
  permissions: {
    index: typeof routes['permissions.index']
    store: typeof routes['permissions.store']
    show: typeof routes['permissions.show']
    update: typeof routes['permissions.update']
    destroy: typeof routes['permissions.destroy']
  }
  warehouses: {
    index: typeof routes['warehouses.index']
    store: typeof routes['warehouses.store']
    show: typeof routes['warehouses.show']
    update: typeof routes['warehouses.update']
    destroy: typeof routes['warehouses.destroy']
  }
  positions: {
    index: typeof routes['positions.index']
    store: typeof routes['positions.store']
    show: typeof routes['positions.show']
    update: typeof routes['positions.update']
    destroy: typeof routes['positions.destroy']
  }
  products: {
    index: typeof routes['products.index']
    store: typeof routes['products.store']
    show: typeof routes['products.show']
    update: typeof routes['products.update']
    destroy: typeof routes['products.destroy']
  }
  stocks: {
    index: typeof routes['stocks.index']
  }
  movements: {
    index: typeof routes['movements.index']
    store: typeof routes['movements.store']
  }
  counts: {
    index: typeof routes['counts.index']
    store: typeof routes['counts.store']
    show: typeof routes['counts.show']
    updateProgress: typeof routes['counts.update_progress']
    progress: typeof routes['counts.progress']
    stream: typeof routes['counts.stream']
  }
  imports: {
    index: typeof routes['imports.index']
    store: typeof routes['imports.store']
    show: typeof routes['imports.show']
  }
}
