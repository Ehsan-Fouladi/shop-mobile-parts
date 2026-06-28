import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  modules: ["@pinia/nuxt"],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: {
        dir: "rtl",
        lang: "fa",
        translate: "no",
      },
      script: [
        { src: "js/plugin/swiper/swiper-bundle.min.js", defer: true },
        { src: "js/dependencies/swiper-script.js", defer: true },
        { src: "js/dependencies/app.js", defer: true },
      ],
    },
  },
  runtimeConfig: {
    public: {
      APP_ENV: process.env.APP_ENV,
      APP_URL: process.env.APP_URL ?? "http://localhost:3000",
      API_URL: "http://api.fixent.ir/api",
    },
  },
});
