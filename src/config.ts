// 整个网站的设定

// 网站的网址，最后面不要加 /
export const siteUrl: string = 'https://ahlye.com'

// 产品的网址，跟着现在打开的网域走。productUrl('travel') 会是：
//   在 ahlye.com     → https://travel.ahlye.com/
//   在 dev.ahlye.com → https://travel.dev.ahlye.com/
export function productUrl(name: string): string {
  let domain = new URL(siteUrl).hostname // 建置网页的时候还没有网域，在自己电脑上看的时候是 localhost，都当成正式网站
  if (typeof location !== 'undefined' && location.hostname.endsWith('.' + domain)) domain = location.hostname
  return `https://${name}.${domain}/`
}

// Google AdSense 的发布商编号，例如 'ca-pub-1234567890123456'
// 填了之后，网站会自动放上 Google 验证用的标签和 ads.txt；还没申请就留空
export const adsenseId: string = ''

// 同行账有没有开放「付费移除广告」。条款和隐私说明里的付费、退款，要改成 true 才会显示
// 在同行账填好 Stripe 之后再改；卖过之后就不要改回 false，付过钱的人还要看得到退款的条款
export const sellsAdRemoval: boolean = false

// 隐私说明和条款最下面，要不要显示「联络方式写在同行账里」
// 同行账的「站长设定」填了对外联络方式之后，再改成 true；没填的话，那一页什么都没有
export const showContact: boolean = true
