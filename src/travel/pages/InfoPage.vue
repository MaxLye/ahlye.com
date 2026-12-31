<script setup lang="ts">
// 关于、隐私说明、条款（/travel/about/、/travel/privacy/、/travel/terms/）
// 内容由同行账专案产生，放在 travel/from-app，不要在这里手改，不然会跟同行账里面写的不一样
import { adsenseId, sellsAdRemoval, showContact } from '../../config.ts'
import { useLanguage } from '../../useLanguage.ts'
import { usePageInfo } from '../../usePageInfo.ts'
import { appUrl, travelTexts } from '../texts.ts'
import TravelLayout from '../TravelLayout.vue'

type PageName = 'about' | 'privacy' | 'terms'

// only 是看情况才显示的：'paid' 有开付费移除广告，'unpaid' 没有开，'ads' 有商家的广告
interface Section {
  title: string
  paragraphs: string[]
  only?: 'paid' | 'unpaid' | 'ads'
}

interface Page {
  title: string
  sections: Section[]
}

interface Google {
  paragraphs: string[]
  links: { url: string; text: string }[]
}

const props = defineProps<{ name: PageName }>()

const files = import.meta.glob<Record<PageName, Page> & { google: Google }>('../from-app/info.*.json', { import: 'default', eager: true })

const { code } = useLanguage()
const text = travelTexts[code]
const info = files[`../from-app/info.${code}.json`]
const page = info[props.name]
const showGoogle = props.name === 'privacy' && adsenseId // 有放 Google 广告才需要写

const sections = page.sections.filter((section) => {
  if (section.only === 'paid') return sellsAdRemoval
  if (section.only === 'unpaid') return !sellsAdRemoval
  if (section.only === 'ads') return adsenseId || sellsAdRemoval
  return true
})

usePageInfo(`${page.title} · ${text.name}`, text.description)
</script>

<template>
  <TravelLayout>
    <article class="reading">
      <h1>{{ page.title }}</h1>

      <template v-for="section in sections" :key="section.title">
        <h2>{{ section.title }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </template>

      <template v-if="showGoogle">
        <p v-for="paragraph in info.google.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <p v-for="item in info.google.links" :key="item.url"><a :href="item.url">{{ item.text }}</a></p>
      </template>

      <p v-if="showContact && name !== 'about'"><a :href="appUrl + 'privacy'">{{ text.contact }}</a></p>
    </article>
  </TravelLayout>
</template>
