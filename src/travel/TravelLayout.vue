<script setup lang="ts">
// 同行账每一页共用的上面和下面，中间放那一页自己的内容
import LanguageLinks from '../components/LanguageLinks.vue'
import { useLanguage } from '../useLanguage.ts'
import { appUrl, sourceUrl, travelTexts } from './texts.ts'
import './travel.css'

const { code, link } = useLanguage()
const text = travelTexts[code]
</script>

<template>
  <header>
    <div class="wrap">
      <RouterLink class="brand" :to="link('/travel/')">
        <img src="/travel/logo.png" alt="" width="36" height="36">
        {{ text.name }}
      </RouterLink>
      <nav>
        <RouterLink :to="link('/travel/guide/')">{{ text.menu.guide }}</RouterLink>
        <RouterLink :to="link('/travel/read/')">{{ text.menu.articles }}</RouterLink>
        <a :href="appUrl">{{ text.menu.open }}</a>
      </nav>
    </div>
  </header>

  <main><slot /></main>

  <footer class="wrap">
    <nav>
      <RouterLink :to="link('/travel/open-source/')">{{ text.menu.openSource }}</RouterLink>
      <a :href="sourceUrl">GitHub</a>
      <RouterLink :to="link('/travel/about/')">{{ text.menu.about }}</RouterLink>
      <RouterLink :to="link('/travel/privacy/')">{{ text.menu.privacy }}</RouterLink>
      <RouterLink :to="link('/travel/terms/')">{{ text.menu.terms }}</RouterLink>
      <RouterLink :to="link('/')">ahlye.com</RouterLink>
    </nav>
    <LanguageLinks />
  </footer>
</template>
