<script setup lang="ts">
// 网址打错时看到的页面
import LanguageLinks from '../components/LanguageLinks.vue'
import homeText from '../text/home.ts'
import { useLanguage } from '../useLanguage.ts'
import { usePageInfo } from '../usePageInfo.ts'

const { code, link } = useLanguage()
const text = homeText[code].notFound

usePageInfo(text.title, text.text)
</script>

<template>
  <main class="home wrap">
    <h1>{{ text.title }}</h1>
    <p class="lead">{{ text.text }}</p>
    <p><RouterLink class="button" :to="link('/')">{{ text.back }}</RouterLink></p>
  </main>

  <footer class="wrap"><LanguageLinks /></footer>
</template>
