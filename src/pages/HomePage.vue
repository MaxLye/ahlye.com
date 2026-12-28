<script setup lang="ts">
// ahlye.com 最外层：产品列表。要加新产品请改 products.ts，这里不用动
import LanguageLinks from '../components/LanguageLinks.vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../products.ts'
import homeText from '../text/home.ts'
import ArticleList from '../travel/ArticleList.vue'
import { useLanguage } from '../useLanguage.ts'
import { usePageInfo } from '../usePageInfo.ts'

const { code, link } = useLanguage()
const text = homeText[code]

usePageInfo('ahlye.com', text.description)
</script>

<template>
  <main class="home wrap">
    <h2>{{ text.ahlye_title }}</h2>
    <p class="lead">{{ text.lead }}</p>

    <ul class="products">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </ul>

    <h2>{{ text.articles }}</h2>
    <ArticleList />
  </main>

  <footer class="wrap">
    <nav><RouterLink :to="link('/travel/privacy/')">{{ text.privacy }}</RouterLink></nav>
    <LanguageLinks />
  </footer>
</template>
