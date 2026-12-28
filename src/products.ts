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
  about?: string // 介绍页的网址。在这个网站里面的写 '/travel/'，在产品自己网站的写 productUrl('名字') + 'intro'，会自动带上现在的语言
  onlyDev?: true // 写了 onlyDev: true 就只在 dev.ahlye.com 看得到，正式网站不会显示。准备好了把那一行删掉
  open: string // 产品本身的网址。放在 名字.ahlye.com 的写 productUrl('名字')，别的地方就写完整的 'https://…'
}

const allProducts: Product[] = [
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
  {
    id: 'scanpass',
    onlyDev: true, // 等 scanpass.ahlye.com 打得开，就删掉这一行
    color: '#463e9c',
    logo: '/scanpass/logo.png',
    name: {
      'zh-cn': 'ScanPass',
      'zh-tw': 'ScanPass',
      en: 'ScanPass',
    },
    text: {
      'zh-cn': '会员和活动的签到系统。给每位会员一张二维码卡，工作人员用手机扫一下就完成签到，没有网络也能继续扫。',
      'zh-tw': '會員和活動的簽到系統。給每位會員一張 QR code 卡，工作人員用手機掃一下就完成簽到，沒有網路也能繼續掃。',
      en: 'Check-in for members and events. Give each member a QR code card, and staff check them in by scanning it with a phone, even without internet.',
    },
    picture: {
      'zh-cn': '/scanpass/img/zh-cn/phone.webp',
      'zh-tw': '/scanpass/img/zh-tw/phone.webp',
      en: '/scanpass/img/en/phone.webp',
    },
    about: productUrl('scanpass') + 'intro',
    open: productUrl('scanpass'),
  },
]

// 真的要显示的产品。import.meta.env.DEV 在 dev.ahlye.com（npm run dev）是 true，在正式网站是 false
export const products = allProducts.filter((product) => !product.onlyDev || import.meta.env.DEV)
