<script setup>
// 所有文章（/travel/read/）
import { useLanguage } from '../../useLanguage.js'
import { usePageInfo } from '../../usePageInfo.js'
import ArticleList from '../ArticleList.vue'
import { travelTexts } from '../texts.js'
import TravelLayout from '../TravelLayout.vue'

const { code } = useLanguage()
const text = travelTexts[code]

usePageInfo(`${text.articles.title} · ${text.name}`, text.articles.lead)
</script>

<template>
  <TravelLayout>
    <div class="reading">
      <h1>{{ text.articles.title }}</h1>
      <p class="lead">{{ text.articles.lead }}</p>
      <ArticleList />
    </div>
  </TravelLayout>
</template>
