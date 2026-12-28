// 最外层（产品列表那一页）和「找不到这一页」的文字
import type { PerLanguage } from '../languages.ts'

interface HomeText {
  ahlye_title: string
  description: string
  lead: string
  more: string
  open: string
  articles: string
  privacy: string
  language: string
  notFound: { title: string; text: string; back: string }
}

const homeText: PerLanguage<HomeText> = {
  'zh-cn': {
    ahlye_title: 'AhLye的百宝库',
    description: '同行账和其他由 ahlye.com 提供的网站与工具。',
    lead: '我们做的网站和工具，都从这里打开。',
    more: '了解更多',
    open: '直接打开',
    articles: '旅行分账文章',
    privacy: '隐私说明',
    language: '语言',
    notFound: { title: '找不到这一页', text: '网址可能打错了，或这一页已经搬走。', back: '回首页' },
  },
  'zh-tw': {
    ahlye_title: 'AhLye的百寶庫',
    description: '同行帳和其他由 ahlye.com 提供的網站與工具。',
    lead: '我們做的網站和工具，都從這裡打開。',
    more: '了解更多',
    open: '直接打開',
    articles: '旅行分帳文章',
    privacy: '隱私說明',
    language: '語言',
    notFound: { title: '找不到這一頁', text: '網址可能打錯了，或這一頁已經搬走。', back: '回首頁' },
  },
  en: {
    ahlye_title: 'AhLye\'s Treasury',
    description: 'Easy Travel and other websites and tools from ahlye.com.',
    lead: 'The websites and tools we make, all in one place.',
    more: 'Learn more',
    open: 'Open it now',
    articles: 'Articles on splitting travel costs',
    privacy: 'Privacy',
    language: 'Language',
    notFound: { title: 'Page not found', text: 'The address may be mistyped, or the page has moved.', back: 'Go to the home page' },
  },
}

export default homeText
