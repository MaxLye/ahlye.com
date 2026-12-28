// 程式从这里开始。ViteSSG 会在建置时把每一页先变成 HTML，所以 Google 不用执行程式也看得到内容
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './routes.ts'
import './style.css'

export const createApp = ViteSSG(App, {
  routes,
  // 换页时回到最上面；网址有 #章节 时跳到那一章；按上一页时回到原本的位置
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash }
    return savedPosition || { top: 0 }
  },
})
