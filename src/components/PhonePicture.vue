<script setup lang="ts">
// 手机外框，里面放一张画面
const { src, alt = '' } = defineProps<{ src: string; alt?: string }>()
</script>

<template>
  <div class="phone">
    <img :src="src" :alt="alt">
  </div>
</template>
