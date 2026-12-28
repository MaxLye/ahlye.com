<script setup>
// 使用指南（/travel/guide/）。内容由同行账专案产生，放在 travel/from-app，不要在这里手改
import { useLanguage } from '../../useLanguage.js'
import { usePageInfo } from '../../usePageInfo.js'
import { travelTexts } from '../texts.js'
import TravelLayout from '../TravelLayout.vue'

const files = import.meta.glob('../from-app/guide.*.json', { import: 'default', eager: true })

const { code } = useLanguage()
const text = travelTexts[code]
const chapters = files[`../from-app/guide.${code}.json`]

usePageInfo(text.guide.title, text.description)
</script>

<template>
  <TravelLayout>
    <article class="reading guide">
      <h1>{{ text.guide.title }}</h1>
      <p class="lead">{{ text.guide.lead }}</p>

      <nav :aria-label="text.guide.contents">
        <ul class="contents">
          <li v-for="chapter in chapters" :key="chapter.id">
            <a :href="`#${chapter.id}`">{{ chapter.title }}</a>
          </li>
        </ul>
      </nav>

      <template v-for="chapter in chapters" :key="chapter.id">
        <h2 :id="chapter.id">{{ chapter.title }}</h2>
        <template v-for="page in chapter.pages" :key="page.title">
          <h3 v-if="page.title !== chapter.title">{{ page.title }}</h3>
          <div v-html="page.html"></div>
        </template>
      </template>
    </article>
  </TravelLayout>
</template>
