<script setup lang="ts">
// 文章列表。skip 是不要列出来的那一篇（读完一篇后，下面只列其他的）
import { useLanguage } from '../useLanguage.ts'
import { articleNames, type ArticleName } from './articles.ts'
import { travelTexts } from './texts.ts'

const props = defineProps<{ skip?: ArticleName }>()

const { code, link } = useLanguage()
const articles = travelTexts[code].articles.list
const names = articleNames.filter((name) => name !== props.skip)
</script>

<template>
  <ul class="article-list">
    <li v-for="name in names" :key="name">
      <RouterLink :to="link(`/travel/read/${name}/`)">
        <b>{{ articles[name].title }}</b>
        <span>{{ articles[name].description }}</span>
      </RouterLink>
    </li>
  </ul>
</template>
