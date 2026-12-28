// ★ 产品列表，会显示在 ahlye.com 最外层，从上往下排
//
// 要加新产品：复制最下面一整个 { … }，贴在后面，改成新产品的内容就好
import { productUrl } from './config.ts'
import type { PerLanguage } from './languages.ts'

// 一个产品要写哪些东西。有 ? 的可以不写
export interface Product {
  id: string // 自己取的英文名字，不要重复
  color: string // 这一格的底色（上面的字是白色，所以要用深一点的颜色）
  logo: string // 图标，档案放在 public 里面。public/travel/logo.png 就写 '/travel/logo.png'
  name: PerLanguage<string> // 产品名字，每种语言都要写
  text: PerLanguage<string> // 一两句介绍，每种语言都要写
  picture?: PerLanguage<string> // 右边的手机画面，每种语言各一张
  about?: string // 介绍页的网址
  open: string // 产品本身的网址。放在 名字.ahlye.com 的写 productUrl('名字')，别的地方就写完整的 'https://…'
}

export const products: Product[] = [
  {
    id: 'travel',
    color: '#3a5a94',
    logo: '/travel/logo.png',
    name: {
      'zh-cn': '同行账',
      'zh-tw': '同行帳',
      en: 'Easy Travel',
    },
    text: {
      'zh-cn': '几个人一起旅行时用的分账网站。谁先付了钱、谁一起分、最后谁该还谁，打开就看得到。',
      'zh-tw': '幾個人一起旅行時用的分帳網站。誰先付了錢、誰一起分、最後誰該還誰，打開就看得到。',
      en: 'Splits the bills for people who travel together. See who paid, who shares each cost and who owes whom.',
    },
    picture: {
      'zh-cn': '/travel/img/zh-cn/phone.webp',
      'zh-tw': '/travel/img/zh-tw/phone.webp',
      en: '/travel/img/en/phone.webp',
    },
    about: '/travel/',
    open: productUrl('travel'),
  },
]
