import { createApp } from 'vue'
import { Quasar } from 'quasar'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'
import App from './App.vue'
import router from './router'
import quasarUserOptions from './quasar-user-options'
import pinia from './stores'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(Quasar, quasarUserOptions)

app.mount('#app')
