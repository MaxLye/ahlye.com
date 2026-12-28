<script setup>
// 关于、隐私说明、条款（/travel/about/、/travel/privacy/、/travel/terms/）
// 内容由同行账专案产生，放在 travel/from-app，不要在这里手改，不然会跟同行账里面写的不一样
import { adsenseId } from '../../config.js'
import { useLanguage } from '../../useLanguage.js'
import { usePageInfo } from '../../usePageInfo.js'
import { travelTexts } from '../texts.js'
import TravelLayout from '../TravelLayout.vue'

const props = defineProps({ name: String }) // about、privacy 或 terms

const files = import.meta.glob('../from-app/info.*.json', { import: 'default', eager: true })

const { code } = useLanguage()
const text = travelTexts[code]
const info = files[`../from-app/info.${code}.json`]
const page = info[props.name]
const showGoogle = props.name === 'privacy' && adsenseId // 有放 Google 广告才需要写

usePageInfo(`${page.title} · ${text.name}`, text.description)
</script>

<template>
  <TravelLayout>
    <article class="reading">
      <h1>{{ page.title }}</h1>

      <template v-for="section in page.sections" :key="section.title">
        <h2>{{ section.title }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </template>

      <template v-if="showGoogle">
        <p v-for="paragraph in info.google.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <p v-for="item in info.google.links" :key="item.url"><a :href="item.url">{{ item.text }}</a></p>
      </template>

      <p v-if="name !== 'about'"><a href="https://travel.ahlye.com/privacy">{{ text.contact }}</a></p>
    </article>
  </TravelLayout>
</template>
