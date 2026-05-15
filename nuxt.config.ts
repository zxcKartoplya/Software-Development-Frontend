export default defineNuxtConfig({
  compatibilityDate: '2026-05-11',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@pinia/nuxt'],
  srcDir: 'app',
  imports: {
    dirs: ['composables', 'composables/api'],
  },
  runtimeConfig: {
    public: {
      apiUrl: '',
    },
  },
  css: ['~/assets/styles/main.scss'],
  ui: {
    colorMode: false,
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/variables" as *;
            @use "~/assets/styles/mixins" as *;
            @use "~/assets/styles/functions" as *;
          `,
        },
      },
    },
  },
})
