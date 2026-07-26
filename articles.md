---
layout: page
---

<script setup>
import { data as articles } from './articles.data.js'
import ArticleIndex from './.vitepress/theme/components/ArticleIndex.vue'
</script>

<ArticleIndex :articles="articles" />

<br><br>
