// 网站有哪几种语言。第一个是预设语言，打开 ahlye.com 就是它
// code：语言代号，文字档案也用这个名字
// name：显示在页面最下面的名字
// prefix：网址前面多的那一段，例如简体的同行账是 /zh-cn/travel/。预设语言留空
//
// 打开网站时先看浏览器的语言，对不上才用预设语言，写在 public/language.js
// 代号要改的话，这些地方要一起改：public/language.js、products.js、text/home.js、style.css 的 :lang、
// travel/texts.js、travel/ 里的档案名字、public/travel/img/ 的资料夹名字
export const languages = [
  { code: 'en', name: 'English', prefix: '' },
  { code: 'zh-cn', name: '简体中文', prefix: '/zh-cn' },
  { code: 'zh-tw', name: '繁體中文', prefix: '/zh-tw' },
]
