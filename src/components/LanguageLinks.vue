<script setup lang="ts">
// 页面最下面的语言切换，会留在同一页，只换语言
import { useRoute } from 'vue-router'
import { languages, type LanguageCode } from '../languages.ts'
import homeText from '../text/home.ts'
import { useLanguage } from '../useLanguage.ts'

const page = (useRoute().meta.page as string) || '/'
const { code } = useLanguage()

// 记住选了哪种语言，下次打开时 src/chooseLanguage.ts 会用到
function remember(language: LanguageCode) {
  try {
    localStorage.lang = language
  } catch {
    // 不能存的话，只影响下次打开
  }
}
</script>

<template>
  <nav :aria-label="homeText[code].language">
    <RouterLink
      v-for="language in languages"
      :key="language.code"
      :to="language.prefix + page"
      :lang="language.code"
      @click="remember(language.code)"
    >
      {{ language.name }}
    </RouterLink>
  </nav>
</template>
