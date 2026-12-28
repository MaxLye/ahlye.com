// 每一页都会用到的语言小工具
//
//   const { code, link } = useLanguage()
//   code            现在是哪种语言，例如 'zh-cn'
//   link('/travel/')  同一种语言的网址，例如 '/zh-cn/travel/'
import { useRoute } from 'vue-router'
import { languages } from './languages.ts'

export function useLanguage() {
  const { path } = useRoute()
  const language = languages.find((l) => l.prefix && (path + '/').startsWith(l.prefix + '/')) || languages[0]

  return {
    code: language.code,
    link: (page: string) => language.prefix + page,
  }
}
