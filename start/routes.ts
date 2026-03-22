/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { throttle } from '#start/limiter'
import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'
import UiMenuController from '#controllers/ui_menu_controller'
import TenantsController from '#controllers/tenants_controller'
import UsersController from '#controllers/users_controller'
import RolesController from '#controllers/roles_controller'
import PermissionsController from '#controllers/permissions_controller'
import WarehousesController from '#controllers/warehouses_controller'
import PositionsController from '#controllers/positions_controller'
import ProductsController from '#controllers/products_controller'
import StocksController from '#controllers/stocks_controller'
import MovementsController from '#controllers/movements_controller'
import CountsController from '#controllers/counts_controller'
import ImportsController from '#controllers/imports_controller'

router.get('/', () => {
  return { service: 'inventory-api', status: 'ok' }
})

router
  .group(() => {
    router.group(() => {
      router.post('login', [AuthController, 'login']).use(throttle)
      router.post('refresh', [AuthController, 'refresh']).use(throttle)
      router.post('logout', [AuthController, 'logout']).use([middleware.auth(), throttle])
    }).prefix('auth')

    router.get('ui/menu', [UiMenuController, 'index']).use(middleware.auth())

    router.resource('tenants', TenantsController).apiOnly()

    router.group(() => {
      router.resource('users', UsersController).apiOnly()
      router.resource('roles', RolesController).apiOnly()
      router.resource('permissions', PermissionsController).apiOnly()
      router.resource('warehouses', WarehousesController).apiOnly()
      router.resource('positions', PositionsController).apiOnly()
      router.resource('products', ProductsController).apiOnly()

      router.get('stocks', [StocksController, 'index'])
      router.get('movements', [MovementsController, 'index'])
      router.post('movements', [MovementsController, 'store'])

      router.get('counts', [CountsController, 'index'])
      router.post('counts', [CountsController, 'store'])
      router.get('counts/:id', [CountsController, 'show'])
      router.patch('counts/:id/progress', [CountsController, 'updateProgress'])
      router.get('counts/:id/progress', [CountsController, 'progress'])
      router.get('counts/:id/stream', [CountsController, 'stream'])

      router.get('imports', [ImportsController, 'index'])
      router.post('imports', [ImportsController, 'store'])
      router.get('imports/:id', [ImportsController, 'show'])
    }).use(middleware.auth())
  })
  .prefix('api/v1')
