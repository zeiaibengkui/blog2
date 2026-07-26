---
layout: page
---

<script setup>
import { data as articles } from './articles.data.js'
import ArticleIndex from './.vitepress/theme/components/ArticleIndex.vue'
</script>

## Recent

<ArticleIndex :articles="articles" :limit="3" />

<br><br>

## About

Hi, my name is Li Chunlai where my first name is Chunlai and my last name is Li.

<a href="https://github.com/zeiaibengkui" target="_blank">Github</a>

<br><br><br><br>
