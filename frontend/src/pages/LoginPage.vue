<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Notify } from 'quasar'
import { useAuthStore } from '@/stores/auth'
import inventoryImage from '@/assets/inventory-login.svg'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const loading = ref(false)
const showPassword = ref(false)

const form = reactive({
  email: 'admin@inventory.local',
  password: 'Admin123!',
  tenantId: Number(import.meta.env.VITE_TENANT_ID ?? 1),
})

async function submit() {
  loading.value = true
  try {
    await authStore.login(form)
    Notify.create({ type: 'positive', message: 'Login exitoso' })
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.push(redirect)
  } catch {
    Notify.create({
      type: 'negative',
      message: 'No se pudo iniciar sesión. Verifica tenant, usuario y contraseña.',
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page row items-center justify-center q-pa-md">
    <q-card class="login-card overflow-hidden" flat bordered>
      <div class="row no-wrap full-height">
        <div class="col-6 gt-sm login-visual column justify-center items-center q-pa-xl">
          <q-img :src="inventoryImage" fit="contain" class="visual-image" />
          <div class="text-h6 text-weight-bold text-primary q-mt-lg">Control de Inventario</div>
          <div class="text-subtitle2 text-grey-7 text-center q-mt-sm">
            Accede a la plataforma para administrar catálogos, movimientos y conteos.
          </div>
        </div>

        <div class="col-12 col-md-6 column justify-center q-pa-xl">
          <div class="text-h5 text-weight-bold">Inventory Frontend</div>
          <div class="text-subtitle2 text-grey-7 q-mt-xs">Acceso para pruebas del backend</div>

          <div class="q-mt-lg q-gutter-md">
            <q-input v-model.number="form.tenantId" type="number" label="Tenant ID" outlined dense>
              <template #prepend>
                <q-icon name="domain" />
              </template>
            </q-input>

            <q-input v-model="form.email" type="email" label="Email" outlined dense>
              <template #prepend>
                <q-icon name="mail" />
              </template>
            </q-input>

            <q-input v-model="form.password" :type="showPassword ? 'text' : 'password'" label="Password" outlined dense>
              <template #prepend>
                <q-icon name="lock" />
              </template>
              <template #append>
                <q-icon
                  :name="showPassword ? 'visibility_off' : 'visibility'"
                  class="cursor-pointer"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>

            <q-btn
              class="full-width"
              color="primary"
              icon="login"
              label="Iniciar sesión"
              :loading="loading"
              @click="submit"
            />
          </div>
        </div>
      </div>
    </q-card>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  background: radial-gradient(circle at top left, #e3f2fd 0%, #bbdefb 45%, #90caf9 100%);
}

.login-card {
  width: 980px;
  max-width: 96vw;
  min-height: 620px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
}

.login-visual {
  background: linear-gradient(160deg, #f5fbff 0%, #e3f2fd 100%);
}

.visual-image {
  width: 100%;
  max-width: 430px;
  border-radius: 18px;
}
</style>
