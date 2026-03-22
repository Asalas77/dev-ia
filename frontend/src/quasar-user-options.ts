import type { QuasarPluginOptions } from 'quasar'
import { Dialog, Loading, Notify } from 'quasar'

export default {
  config: {
    notify: {
      position: 'top-right',
      timeout: 2500,
    },
  },
  plugins: {
    Dialog,
    Loading,
    Notify,
  },
} satisfies QuasarPluginOptions
