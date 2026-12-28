// 设定这一页的标题和介绍，会显示在浏览器分页和 Google 搜寻结果
//
//   usePageInfo('标题', '一两句介绍')
import { useHead, type Link } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { adsenseId, siteUrl } from './config.ts'
import { languages } from './languages.ts'
import { useLanguage } from './useLanguage.ts'

export function usePageInfo(title: string, description: string) {
  const page = useRoute().meta.page as string | undefined // 「找不到这一页」没有
  const { code, link } = useLanguage()

  const meta = [{ name: 'description', content: description }]
  if (adsenseId) meta.push({ name: 'google-adsense-account', content: adsenseId })

  const links: Link[] = []
  if (page) {
    // 告诉 Google 这一页的正式网址，和其他语言的版本在哪里
    links.push({ rel: 'canonical', href: siteUrl + link(page) })
    for (const language of languages) {
      links.push({ rel: 'alternate', hreflang: language.code, href: siteUrl + language.prefix + page })
    }
    links.push({ rel: 'alternate', hreflang: 'x-default', href: siteUrl + page }) // 其他语言的人看预设语言
  } else {
    // 「找不到这一页」不要出现在搜寻结果
    meta.push({ name: 'robots', content: 'noindex' })
  }

  useHead({ title, htmlAttrs: { lang: code }, meta, link: links })
}
