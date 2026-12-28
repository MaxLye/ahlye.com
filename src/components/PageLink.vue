<script setup lang="ts">
// 连到产品的某一页，会带上现在的语言
//   '/travel/'     这个网站里面的页面，中文会变成 /zh-cn/travel/
//   'https://…'    产品自己的网站，后面会加 ?lang=zh-cn
import { useLanguage } from '../useLanguage.ts'

defineProps<{ to: string }>()

const { code, link } = useLanguage()
</script>

<template>
  <RouterLink v-if="to.startsWith('/')" :to="link(to)"><slot /></RouterLink>
  <a v-else :href="`${to}?lang=${code}`"><slot /></a>
</template>
