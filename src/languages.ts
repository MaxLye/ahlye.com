// 网站有哪几种语言。第一个是预设语言，打开 ahlye.com 就是它
// code：语言代号，文字档案也用这个名字
// name：显示在页面最下面的名字
// prefix：网址前面多的那一段，例如简体的同行账是 /zh-cn/travel/。预设语言留空
//
// 打开网站时先看浏览器的语言，对不上才用预设语言，写在 chooseLanguage.ts
//
// 要改代号或加新语言：先改下面的 LanguageCode，再执行 npm run check，漏掉的地方会一个一个列出来
// 不会列出来的有这几个，要自己记得改：chooseLanguage.ts、style.css 的 :lang、
// travel/articles 和 travel/from-app 的档案名字、public/travel/img 的资料夹名字
export type LanguageCode = 'en' | 'zh-cn' | 'zh-tw'

// 「每种语言各有一份」的意思。用了它的地方，少写一种语言就会有红线
export type PerLanguage<T> = Record<LanguageCode, T>

interface Language {
  code: LanguageCode
  name: string
  prefix: string
}

export const languages: Language[] = [
  { code: 'en', name: 'English', prefix: '' },
  { code: 'zh-cn', name: '简体中文', prefix: '/zh-cn' },
  { code: 'zh-tw', name: '繁體中文', prefix: '/zh-tw' },
]
