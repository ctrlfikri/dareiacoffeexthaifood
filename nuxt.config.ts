import { resolve } from 'node:path'

export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss', '@vercel/analytics'],

  css: [resolve(__dirname, 'app/assets/css/main.css')],

  future: {
    compatibilityVersion: 4,
  },

  compatibilityDate: '2024-11-01',

  app: {
    head: {
      title: 'Dareia Coffee x Thai Food — Penang',
      meta: [
        { charset: 'utf-8' },
        { name: 'theme-color', content: '#D3202A' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content: 'Dareia Coffee x Thai Food — Western, Local & Authentic Thai Food in Farlim, Air Itam, Penang.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Sarabun:wght@300;400;500;600;700&family=Noto+Serif+Thai:wght@500;700;900&display=swap',
        },
      ],
    },
  },

  vite: {
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit'],
    },
  },
})
