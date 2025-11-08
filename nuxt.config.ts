import { defineNuxtConfig } from 'nuxt/config'

// Nuxt 3 configuration
export default defineNuxtConfig({
  ssr: false, // Client-only; chat overlay doesn't benefit from SSR
  app: {
    baseURL: '/emchat/', // For GitHub Pages deployment under repo path
    head: {
      htmlAttrs: {},
      bodyAttrs: {
        class: 'bg-slate-600'
      },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap'
        }
      ],
      script: [
        {
          src: 'https://cdn.tailwindcss.com?plugins=forms,typography,aspect-ratio,line-clamp,container-queries',
          defer: false
        }
      ],
      style: [
        { children: "* { font-family: 'Poppins', sans-serif; }" }
      ]
    }
  },
  nitro: {
    preset: 'github_pages'
  },
  components: [{ path: '~/components', pathPrefix: false }]
})
