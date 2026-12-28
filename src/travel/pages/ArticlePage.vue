<script setup>
// 一篇文章（/travel/read/文章名字/）。内容在 travel/articles 资料夹，每种语言一个 HTML 档
import { useLanguage } from '../../useLanguage.js'
import { usePageInfo } from '../../usePageInfo.js'
import ArticleList from '../ArticleList.vue'
import { appUrl, travelTexts } from '../texts.js'
import TravelLayout from '../TravelLayout.vue'

const props = defineProps({ name: String })

const files = import.meta.glob('../articles/*.html', { query: '?raw', import: 'default', eager: true })

const { code } = useLanguage()
const text = travelTexts[code]
const article = text.articles.list[props.name]
const body = files[`../articles/${props.name}.${code}.html`]

usePageInfo(`${article.title} · ${text.name}`, article.description)
</script>

<template>
  <TravelLayout>
    <article class="reading">
      <h1>{{ article.title }}</h1>
      <p class="lead">{{ article.description }}</p>
      <div v-html="body"></div>
      <p><a class="button" :href="appUrl">{{ text.top.start }}</a></p>

      <h2>{{ text.articles.others }}</h2>
      <ArticleList :skip="name" />
    </article>
  </TravelLayout>
</template>
