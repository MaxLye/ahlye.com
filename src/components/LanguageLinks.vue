<script setup>
// 页面最下面的语言切换，会留在同一页，只换语言
import { useRoute } from 'vue-router'
import { languages } from '../languages.js'
import homeText from '../text/home.js'
import { useLanguage } from '../useLanguage.js'

const page = useRoute().meta.page || '/'
const { code } = useLanguage()
</script>

<template>
  <nav :aria-label="homeText[code].language">
    <RouterLink
      v-for="language in languages"
      :key="language.code"
      :to="language.prefix + page"
      :lang="language.code"
    >
      {{ language.name }}
    </RouterLink>
  </nav>
</template>
