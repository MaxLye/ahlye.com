// 同行账三种语言的文字。用法：const text = travelTexts[code]
import en from './text/en.js'
import hans from './text/zh-Hans.js'
import hant from './text/zh-Hant.js'

export const travelTexts = { 'zh-Hans': hans, 'zh-Hant': hant, en }

// 同行账本身的网址
export const appUrl = 'https://travel.ahlye.com/'
