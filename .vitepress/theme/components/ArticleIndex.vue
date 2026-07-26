<script lang="ts" setup>
import { ref } from 'vue'
import CatoLabel from './CatoLabel.vue'

interface ArticleItem {
  title: string
  url: string
  brief: string
  cato: string
  labelList: string[]
  time: string
  catoColor?: string
  labelColors?: Record<string, string>
}

const props = defineProps<{
  articles: ArticleItem[]
  limit?: number
  showSearch?: boolean
}>()

const search = ref('')

function matches(article: ArticleItem): boolean {
  if (!search.value) return true
  try {
    return !!JSON.stringify(article).match(search.value)
  } catch {
    return JSON.stringify(article).includes(search.value)
  }
}

function formatTime(t: string) {
  if (!t) return ''
  const d = new Date(t)
  if (isNaN(d.getTime())) return t
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <div class="timeline">
    <div class="input-group mb-4 bg-transparent border rounded" v-if="showSearch !== false">
      <span class="input-group-text">Search</span>
      <input v-model="search" class="form-control" placeholder="Regexp" />
    </div>

    <div
      v-for="(article, idx) in articles.filter(matches)"
      :key="article.url"
      v-show="!limit || idx < limit"
      class="timeline-item"
    >
      <div class="timeline-marker">
        <div class="timeline-dot"></div>
        <div class="timeline-line"></div>
      </div>
      <div class="timeline-content">
        <a :href="article.url" class="text-decoration-none">
          <div class="time">{{ formatTime(article.time) }}</div>
          <h5 class="title">{{ article.title }}</h5>
          <div class="labels mb-1" v-if="article.cato || article.labelList.length">
            <CatoLabel v-if="article.cato" :name="article.cato" :color="article.catoColor" />
            <CatoLabel v-for="label in article.labelList" :key="label" :name="label"
              :color="(article.labelColors || {})[label]" is-label />
          </div>
          <p class="brief" v-if="article.brief">{{ article.brief }}</p>
          <span class="continue-link">Continue &rarr;</span>
        </a>
      </div>
    </div>
  </div>

  <a v-if="limit" href="/articles" class="text-decoration-none">
    <div class="more-link">Explore More &rarr;</div>
  </a>
</template>

<style lang="scss" scoped>
.timeline {
  position: relative;
  padding-left: 1rem;
}

.timeline-item {
  display: flex;
  gap: 1.5rem;
  padding-bottom: 1.5rem;

  &:last-child .timeline-line {
    display: none;
  }

  &:hover .continue-link {
    opacity: .5;
  }
}

.timeline-marker {
  position: relative;
  flex-shrink: 0;
  width: 12px;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--bs-primary, #268bd2);
  border: 2px solid var(--vp-c-bg);
  position: relative;
  z-index: 1;
}

.timeline-line {
  position: absolute;
  top: 14px;
  left: 5px;
  width: 2px;
  height: calc(100% + 1.5rem);
  background: var(--bs-border-color, #495057);
}

.timeline-content {
  flex: 1;
  min-width: 0;

  .time {
    font-size: .8em;
    color: var(--bs-secondary-color, #6c757d);
    margin-bottom: .25rem;
  }

  .title {
    margin: 0 0 .25rem;
    color: var(--bs-heading-color);
  }

  .brief {
    color: var(--bs-body-color);
    margin-bottom: .25rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.continue-link {
  opacity: 0;
  transition: .2s;
  font-size: .9em;
  color: var(--bs-link-color, #268bd2);

  .timeline-item:hover & {
    opacity: .5;
    &:hover { opacity: 1; }
  }
}

.more-link {
  padding: 1rem 0;
  font-size: 1.1em;
  color: var(--bs-link-color, #268bd2);
  margin-left: calc(12px + 1.5rem);
}
</style>
