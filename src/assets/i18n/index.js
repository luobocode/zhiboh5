import Vue from 'vue'
import VueI18n from 'vue-i18n'

Vue.use(VueI18n)

// 注册i18n实例并引入语言文件
const i18n = new VueI18n({
  locale: 'zh-en',
  fallbackLocale: 'zh-en',
  messages: {
    'zh-cn': require('@/assets/languages/zh_cn.json'),
    'zh-en': require('@/assets/languages/zh_en.json'),
    'en-us': require('@/assets/languages/en_us.json'),
    'tr': require('@/assets/languages/zh_tr.json'), // 土耳其
    'mongolian': require('@/assets/languages/mongolian.json'),
    'vi': require('@/assets/languages/vi.json'),
    'ar': require('@/assets/languages/ar.json'),
    'pt': require('@/assets/languages/pt.json'), // 葡萄牙语
    'nl': require('@/assets/languages/nl.json'), // 荷兰语
    'hi': require('@/assets/languages/hi.json'), // 印地语
    'es': require('@/assets/languages/es.json'), // 西班牙语言
  }
})

export default i18n
