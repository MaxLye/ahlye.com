// 网站有哪几种语言。第一个是预设语言，打开 ahlye.com 就是它
// code：语言代号，文字档案也用这个名字
// name：显示在页面最下面的名字
// prefix：网址前面多的那一段，例如简体的同行账是 /zh-Hans/travel/。预设语言留空
export const languages = [
  { code: 'en', name: 'English', prefix: '' },
  { code: 'zh-Hans', name: '简体中文', prefix: '/zh-cn' },
  { code: 'zh-Hant', name: '繁體中文', prefix: '/zh-tw' },
]
