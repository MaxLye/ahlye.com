// 哪个网址显示哪一页。每一页都会自动有三种语言，这里只要写一次
import { languages } from './languages.js'
import { articleNames } from './travel/articles.js'
import HomePage from './pages/HomePage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

const pages = [
  // ahlye.com 最外层
  { path: '/', component: HomePage },

  // 同行账
  { path: '/travel/', component: () => import('./travel/pages/IntroPage.vue') },
  { path: '/travel/guide/', component: () => import('./travel/pages/GuidePage.vue') },
  { path: '/travel/read/', component: () => import('./travel/pages/ArticleListPage.vue') },
  ...articleNames.map((name) => ({
    path: `/travel/read/${name}/`,
    component: () => import('./travel/pages/ArticlePage.vue'),
    props: { name },
  })),
  ...['about', 'privacy', 'terms'].map((name) => ({
    path: `/travel/${name}/`,
    component: () => import('./travel/pages/InfoPage.vue'),
    props: { name },
  })),
]

export const routes = [
  ...languages.flatMap((language) =>
    pages.map((page) => ({
      ...page,
      path: language.prefix + page.path, // 例如 /zh-Hans + /travel/
      meta: { page: page.path }, // 不含语言的网址，切换语言时要用
    })),
  ),
  { path: '/404', component: NotFoundPage },
  { path: '/:anything(.*)*', component: NotFoundPage },
]
