<script setup lang="ts">
// 自己架设（/travel/open-source/）。内容在 travel/open-source 资料夹，每种语言一个 HTML 档
import { useLanguage } from '../../useLanguage.ts'
import { usePageInfo } from '../../usePageInfo.ts'
import { sourceUrl, travelTexts } from '../texts.ts'
import TravelLayout from '../TravelLayout.vue'

const files = import.meta.glob<string>('../open-source/*.html', { query: '?raw', import: 'default', eager: true })

const { code } = useLanguage()
const text = travelTexts[code]
const page = text.openSource
const body = files[`../open-source/${code}.html`]

usePageInfo(`${page.title} · ${text.name}`, page.description)
</script>

<template>
  <TravelLayout>
    <article class="reading">
      <h1>{{ page.title }}</h1>
      <p class="lead">{{ page.description }}</p>
      <p><a class="button" :href="sourceUrl">{{ page.github }}</a></p>
      <div v-html="body"></div>
    </article>
  </TravelLayout>
</template>
