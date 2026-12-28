<script setup>
// 手机外框，里面放一张画面
defineProps({
  src: String,
  alt: { type: String, default: '' },
})
</script>

<template>
  <div class="phone">
    <img :src="src" :alt="alt">
  </div>
</template>
