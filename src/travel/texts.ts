// 同行账三种语言的文字。用法：const text = travelTexts[code]
import { productUrl } from '../config.ts'
import type { PerLanguage } from '../languages.ts'
import en from './text/en.ts'
import cn, { type TravelText } from './text/zh-cn.ts'
import tw from './text/zh-tw.ts'

export const travelTexts: PerLanguage<TravelText> = { 'zh-cn': cn, 'zh-tw': tw, en }

// 同行账本身的网址
export const appUrl = productUrl('travel')

// 开放原始码的地方
export const sourceUrl = 'https://github.com/MaxLye/travel'
