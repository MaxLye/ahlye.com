import { readFileSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import { defineConfig, transformWithOxc, type Plugin } from 'vite'

// 把 src/chooseLanguage.ts 放进 index.html 写着「先决定语言」的地方
const chooseLanguage: Plugin = {
  name: 'choose-language',
  async transformIndexHtml(html) {
    const file = 'src/chooseLanguage.ts'
    const { code } = await transformWithOxc(readFileSync(file, 'utf8'), file)
    return html.replace('<!-- 先决定语言 -->', () => `<script>\n${code}</script>`)
  },
}

export default defineConfig({
  plugins: [vue(), chooseLanguage],

  // 下面两个只跟 npm run dev 有关，不影响正式网站
  server: { allowedHosts: ['dev.ahlye.com'] }, // 允许用这个网址看开发中的画面
  cacheDir: process.env.VITE_CACHE, // 暂存放哪里；没设定就用预设的
})
