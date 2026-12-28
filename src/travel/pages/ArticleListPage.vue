<script setup lang="ts">
// 所有文章（/travel/read/）
import { useLanguage } from '../../useLanguage.ts'
import { usePageInfo } from '../../usePageInfo.ts'
import ArticleList from '../ArticleList.vue'
import { travelTexts } from '../texts.ts'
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
