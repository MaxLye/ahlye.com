// 打开网站时决定用哪种语言
//
//   1. 网址已经写明中文（/zh-cn/、/zh-tw/）：不用换
//   2. 自己在页面最下面选过语言：照他选的
//   3. 没选过：看浏览器的语言，有对得上的就用
//   4. 都对不上：英文
//
// 这个档案会直接写进每一页的 <head>（做法在 vite.config.ts），画面出来之前就先执行，才不会先闪一下英文
// 所以这里不能 import 别的档案，加新语言时下面这行也要加
const chinese = ['zh-cn', 'zh-tw']

if (!chinese.includes(location.pathname.split('/')[1])) {
  const language = chosen() || fromBrowser()
  if (chinese.includes(language)) location.replace('/' + language + location.pathname + location.hash)
}

// 自己选过的语言，没选过就是空的
function chosen(): string {
  // 从同行账按过来时，网址会带 ?lang=en，当成他选的
  const asked = new URLSearchParams(location.search).get('lang') || ''
  try {
    if (asked === 'en' || chinese.includes(asked)) localStorage.lang = asked
    return localStorage.lang || ''
  } catch {
    return asked // 有些浏览器的无痕模式不能存
  }
}

function fromBrowser(): string {
  for (const name of navigator.languages) {
    if (/^zh\b.*(hant|tw|hk|mo)/i.test(name)) return 'zh-tw' // 台湾、香港、澳门
    if (/^zh\b/i.test(name)) return 'zh-cn'
    if (/^en\b/i.test(name)) return 'en'
  }
  return 'en'
}
