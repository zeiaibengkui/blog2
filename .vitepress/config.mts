import { defineConfig } from 'vitepress'
import VueDevTools from 'vite-plugin-vue-devtools'
import katex from 'markdown-it-katex'

export default defineConfig({
  title: "Zabk's Blog",
  description: 'Personal blog by Li Chunlai',
  titleTemplate: ':title',
  lang: 'en',
  base: '/',
  cleanUrls: true,
  outDir: 'dist',
  srcExclude: ['_template.md', 'README.md'],

  markdown: {
    config: (md) => {
      md.use(katex)
    },
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Articles', link: '/articles' },
      { text: 'chunl.ai', link: '//chunl.ai' },
    ],
    outline: { level: [2, 3], label: 'Table of Contents' },
    docFooter: { prev: false, next: false },
  },

  head: [
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/katex@0.16/dist/katex.min.css' }],
  ],

  vite: {
    plugins: [VueDevTools()],
  },
})
