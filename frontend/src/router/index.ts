import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import ResourcePage from '@/pages/ResourcePage.vue'
import StocksPage from '@/pages/StocksPage.vue'
import MovementsPage from '@/pages/MovementsPage.vue'
import CountsPage from '@/pages/CountsPage.vue'
import ImportsPage from '@/pages/ImportsPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import pinia from '@/stores'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: { public: true },
    },
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'dashboard', component: DashboardPage },
        { path: 'tenants', name: 'tenants', component: ResourcePage, meta: { resourceKey: 'tenants' } },
        { path: 'users', name: 'users', component: ResourcePage, meta: { resourceKey: 'users' } },
        { path: 'roles', name: 'roles', component: ResourcePage, meta: { resourceKey: 'roles' } },
        { path: 'permissions', name: 'permissions', component: ResourcePage, meta: { resourceKey: 'permissions' } },
        { path: 'warehouses', name: 'warehouses', component: ResourcePage, meta: { resourceKey: 'warehouses' } },
        { path: 'positions', name: 'positions', component: ResourcePage, meta: { resourceKey: 'positions' } },
        { path: 'products', name: 'products', component: ResourcePage, meta: { resourceKey: 'products' } },
        { path: 'stocks', name: 'stocks', component: StocksPage },
        { path: 'movements', name: 'movements', component: MovementsPage },
        { path: 'counts', name: 'counts', component: CountsPage },
        { path: 'imports', name: 'imports', component: ImportsPage },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundPage,
      meta: { public: true },
    },
  ],
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore(pinia)

  if (!authStore.session && !to.meta.public) {
    await authStore.restore()
  }

  if (!to.meta.public && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.name === 'login' && authStore.isAuthenticated) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
