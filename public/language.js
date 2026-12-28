// 打开网站时决定用哪种语言。放在 <head> 执行，画面才不会先闪一下英文
//
//   1. 网址已经写明中文（/zh-cn/、/zh-tw/）：不用换
//   2. 自己在页面最下面选过语言：照他选的
//   3. 没选过：看浏览器的语言，有对得上的就用
//   4. 都对不上：英文
;(function () {
  const chinese = ['zh-cn', 'zh-tw']
  if (chinese.includes(location.pathname.split('/')[1])) return

  const language = chosen() || fromBrowser()
  if (chinese.includes(language)) location.replace('/' + language + location.pathname + location.hash)

  function chosen() {
    // 从同行账按过来时，网址会带 ?lang=en，当成他选的
    const asked = new URLSearchParams(location.search).get('lang')
    try {
      if (asked === 'en' || chinese.includes(asked)) localStorage.lang = asked
      return localStorage.lang
    } catch {
      return asked // 有些浏览器的无痕模式不能存
    }
  }

  function fromBrowser() {
    for (const name of navigator.languages) {
      if (/^zh\b.*(hant|tw|hk|mo)/i.test(name)) return 'zh-tw' // 台湾、香港、澳门
      if (/^zh\b/i.test(name)) return 'zh-cn'
      if (/^en\b/i.test(name)) return 'en'
    }
  }
})()
