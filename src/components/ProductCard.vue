<script setup lang="ts">
// 最外层的一格产品。内容来自 products.ts
import type { Product } from '../products.ts'
import homeText from '../text/home.ts'
import { useLanguage } from '../useLanguage.ts'
import PageLink from './PageLink.vue'
import PhonePicture from './PhonePicture.vue'

defineProps<{ product: Product }>()

const { code } = useLanguage()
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
        <PageLink v-if="product.about" class="button" :to="product.about">{{ text.more }}</PageLink>
        <PageLink :to="product.open">{{ text.open }}</PageLink>
      </div>
    </div>
    <PhonePicture v-if="product.picture" :src="product.picture[code]" />
  </li>
</template>
