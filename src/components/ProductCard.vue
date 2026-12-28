<script setup lang="ts">
// 最外层的一格产品。内容来自 products.ts
import type { Product } from '../products.ts'
import homeText from '../text/home.ts'
import { useLanguage } from '../useLanguage.ts'
import PhonePicture from './PhonePicture.vue'

defineProps<{ product: Product }>()

const { code, link } = useLanguage()
const text = homeText[code]
</script>

<template>
  <li class="product" :style="{ background: product.color }">
    <div class="product-text">
      <h2>
        <img :src="product.logo" alt="" width="52" height="52">
        {{ product.name[code] }}
      </h2>
      <p>{{ product.text[code] }}</p>
      <div class="buttons">
        <RouterLink v-if="product.about" class="button" :to="link(product.about)">{{ text.more }}</RouterLink>
        <a :href="product.open">{{ text.open }}</a>
      </div>
    </div>
    <PhonePicture v-if="product.picture" :src="product.picture[code]" />
  </li>
</template>
