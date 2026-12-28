// 分账文章有哪几篇，也是显示的顺序
//
// 要加一篇新文章：
//   1. 在下面加它的英文名字，例如 'new-article'（会变成网址 /travel/read/new-article/）
//   2. 在 articles 资料夹放三个档案：new-article.zh-cn.html、new-article.zh-tw.html、new-article.en.html
//   3. 在 text 资料夹三个档案的 articles.list 里，写它的标题和一句介绍
export const articleNames = ['split-bills', 'currency', 'family'] as const

export type ArticleName = (typeof articleNames)[number] // 'split-bills'、'currency' 或 'family'
