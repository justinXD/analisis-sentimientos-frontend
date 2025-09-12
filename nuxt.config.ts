// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import 'dotenv/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    apiKey: process.env.NUXT_API_KEY,
    apiUrl: process.env.NUXT_API_URL
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss(),],
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image'
  ]
})