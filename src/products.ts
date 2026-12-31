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
  features?: PerLanguage<string[]> // 特点，一句一个，前面会有勾。写四个最整齐，每种语言的数量要一样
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
    features: {
      'zh-cn': ['外币自动换算成你们的币别', '算出转账次数最少的还法', '小孩和长辈没有手机也能分', '没有网络也能记账'],
      'zh-tw': ['外幣自動換算成你們的幣別', '算出轉帳次數最少的還法', '小孩和長輩沒有手機也能分', '沒有網路也能記帳'],
      en: ['Converts foreign money for you', 'Settles up in the fewest transfers', 'Kids and elders need no phone', 'Works without internet'],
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
    id: 'eatoday',
    color: '#0c6b58',
    logo: '/eatoday/logo.png',
    name: {
      'zh-cn': '今天吃什么',
      'zh-tw': '今天吃什麼',
      en: 'What to Eat Today',
    },
    text: {
      'zh-cn': '帮你决定这一餐。看你的口味、忌口、位置和天气，每次给你至少五个选择，也告诉你为什么推荐。',
      'zh-tw': '幫你決定這一餐。看你的口味、忌口、位置和天氣，每次給你至少五個選擇，也告訴你為什麼推薦。',
      en: 'Settles what to eat. Get at least five ideas each time, based on your tastes, what you avoid, where you are and the weather, with the reason for each.',
    },
    features: {
      'zh-cn': ['不能吃的和会过敏的先排除', '一群人也能一次决定', '出国自动换币别和当地节日', '店家可以免费放菜单'],
      'zh-tw': ['不能吃的和會過敏的先排除', '一群人也能一次決定', '出國自動換幣別和當地節日', '店家可以免費放菜單'],
      en: ['Rules out what you can\'t eat first', 'Decides for a whole group', 'Local currency and holidays abroad', 'Free menu pages for places'],
    },
    picture: {
      'zh-cn': '/eatoday/img/zh-cn/phone.webp',
      'zh-tw': '/eatoday/img/zh-tw/phone.webp',
      en: '/eatoday/img/en/phone.webp',
    },
    about: productUrl('eatoday') + 'intro',
    onlyDev: true, // eatoday.ahlye.com 还没架好。架好之后把这一行删掉，正式网站就会显示
    open: productUrl('eatoday'),
  },
  {
    id: 'scanpass',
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
    features: {
      'zh-cn': ['会员不用注册或装 app', '一次印好全部会员卡', '谁迟到自动标出来', '每个员工只开需要的权限'],
      'zh-tw': ['會員不用註冊或裝 app', '一次印好全部會員卡', '誰遲到自動標出來', '每個員工只開需要的權限'],
      en: ['No sign-up or app for members', 'Prints all your member cards at once', 'Marks late arrivals for you', 'Staff see only what they need'],
    },
    picture: {
      'zh-cn': '/scanpass/img/zh-cn/phone.webp',
      'zh-tw': '/scanpass/img/zh-tw/phone.webp',
      en: '/scanpass/img/en/phone.webp',
    },
    about: productUrl('scanpass') + 'intro',
    open: productUrl('scanpass'),
  },
  {
    id: 'library',
    color: '#17604a',
    logo: '/library/logo.png',
    name: {
      'zh-cn': '图书馆系统',
      'zh-tw': '圖書館系統',
      en: 'Library System',
    },
    text: {
      'zh-cn': '给图书馆用的借还书系统。书和借书证都有条码，扫一下就能借、能还，谁借了哪本、什么时候该还，一查就知道。',
      'zh-tw': '給圖書館用的借還書系統。書和借書證都有條碼，掃一下就能借、能還，誰借了哪本、什麼時候該還，一查就知道。',
      en: 'Lending for libraries. Books and library cards carry barcodes, so one scan borrows or returns a book, and you can always see who has it and when it is due.',
    },
    features: {
      'zh-cn': ['自助借还书，不用等柜台', '会员自己上网查书、预约', '输入 ISBN 自动填好书的资料', '多间图书馆各管各的'],
      'zh-tw': ['自助借還書，不用等櫃檯', '會員自己上網查書、預約', '輸入 ISBN 自動填好書的資料', '多間圖書館各管各的'],
      en: ['Self-service borrowing and returns', 'Members search and reserve online', 'Fills in book details from the ISBN', 'Separate data for each library'],
    },
    picture: {
      'zh-cn': '/library/img/zh-cn/phone.webp',
      'zh-tw': '/library/img/zh-tw/phone.webp',
      en: '/library/img/en/phone.webp',
    },
    about: productUrl('library') + 'intro',
    open: productUrl('library') + 'login',
  },
]

// 真的要显示的产品。import.meta.env.DEV 在 dev.ahlye.com（npm run dev）是 true，在正式网站是 false
export const products = allProducts.filter((product) => !product.onlyDev || import.meta.env.DEV)
