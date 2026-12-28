import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],

  // 下面两个只跟 npm run dev 有关，不影响正式网站
  server: { allowedHosts: ['dev.ahlye.com'] }, // 允许用这个网址看开发中的画面
  cacheDir: process.env.VITE_CACHE, // 暂存放哪里；没设定就用预设的
})
