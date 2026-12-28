// ★ 产品列表，会显示在 ahlye.com 最外层，从上往下排
//
// 要加新产品：复制下面一整个 { … }，贴在后面，改成新产品的内容就好。
//
// id       自己取的英文名字，不要重复
// color    这一格的底色（上面的字是白色，所以要用深一点的颜色）
// logo     图标，档案放在 public 里面。public/travel/logo.png 就写 '/travel/logo.png'
// name     产品名字，三种语言都要写
// text     一两句介绍，三种语言都要写
// picture  右边的手机画面，三种语言各一张。没有图就整段不写
// about    介绍页的网址。没有介绍页就不写
// open     产品本身的网址
export const products = [
  {
    id: 'travel',
    color: '#3a5a94',
    logo: '/travel/logo.png',
    name: {
      'zh-Hans': '同行账',
      'zh-Hant': '同行帳',
      en: 'Easy Travel',
    },
    text: {
      'zh-Hans': '几个人一起旅行时用的分账网站。谁先付了钱、谁一起分、最后谁该还谁，打开就看得到。',
      'zh-Hant': '幾個人一起旅行時用的分帳網站。誰先付了錢、誰一起分、最後誰該還誰，打開就看得到。',
      en: 'Splits the bills for people who travel together. See who paid, who shares each cost and who owes whom.',
    },
    picture: {
      'zh-Hans': '/travel/img/zh-Hans/phone.webp',
      'zh-Hant': '/travel/img/zh-Hant/phone.webp',
      en: '/travel/img/en/phone.webp',
    },
    about: '/travel/',
    open: 'https://travel.ahlye.com/',
  },
]
