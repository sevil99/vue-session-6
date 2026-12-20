import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  extras: ['roboto-font', 'material-icons'],

  build: {
    vueRouterMode: 'hash',
  },

  framework: {
    lang: 'ru',
  },
}))
