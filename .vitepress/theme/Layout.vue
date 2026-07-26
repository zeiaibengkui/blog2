<script lang="ts" setup>
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { watch, onMounted, computed } from 'vue'
import Giscus from '@giscus/vue'
import WallpaperDark from './components/WallpaperDark.vue'
import WallpaperLight from './components/WallpaperLight.vue'

const { Layout } = DefaultTheme
const { frontmatter, page, isDark } = useData()
const route = useRoute()

function applyTheme() {
  document.body.dataset.bsTheme = isDark.value ? 'dark' : 'light'
}

onMounted(() => {
  const stored = localStorage.getItem('theme')
  if (stored !== null) {
    isDark.value = stored !== 'true'
    localStorage.removeItem('theme')
  }
  applyTheme()
})

watch(isDark, applyTheme, { immediate: true })

const isArticle = computed(() => {
  const p = route.path
  return p.startsWith('/articles/') && !p.endsWith('/articles')
})

const giscusTheme = computed(() => isDark.value ? 'dark' : 'light')
</script>

<template>
  <WallpaperDark v-if="isDark" />
  <WallpaperLight v-else />

  <Layout>
    <template #doc-before>
      <div class="breadcrumb-nav" v-if="isArticle">
        <a href="/">Home</a>
        <span class="sep">/</span>
        <a href="/articles">Articles</a>
        <span class="sep">/</span>
        <span>{{ frontmatter.title }}</span>
      </div>
    </template>

    <template #doc-after>
      <div class="doc-footer" v-if="isArticle">
        <hr>
        <a :href="`/articles/${page.filePath.replace('articles/', '')}`" download>
          Download Markdown
        </a>
        <Giscus
          class="mt-4"
          repo="zeiaibengkui/zeiaibengkui.github.io"
          repo-id="R_kgDOQ8BJxQ"
          category="General"
          category-id="DIC_kwDOQ8BJxc4C3LNU"
          mapping="title"
          strict="0"
          reactions-enabled="1"
          emit-metadata="0"
          input-position="top"
          :theme="giscusTheme"
          lang="en"
        />
      </div>
    </template>
  </Layout>
</template>

<style lang="scss">
.breadcrumb-nav {
  padding: 8px 0;
  font-size: .9em;
  .sep { margin: 0 6px; opacity: .5; }
}

.doc-footer {
  margin-top: 2rem;
}

.VPContent {
  padding-left: var(--bs-gutter-x, 1.5rem) !important;
  padding-right: var(--bs-gutter-x, 1.5rem) !important;
}

.vp-doc, .VPPage {
  margin: 0 auto;
  width: 100%;
}

@media (min-width: 576px) { .vp-doc, .VPPage { max-width: 540px; } }
@media (min-width: 768px) { .vp-doc, .VPPage { max-width: 720px; } }
@media (min-width: 992px) { .vp-doc, .VPPage { max-width: 960px; } }
@media (min-width: 1200px) { .vp-doc, .VPPage { max-width: 1140px; } }
@media (min-width: 1400px) { .vp-doc, .VPPage { max-width: 1320px; } }


</style>
