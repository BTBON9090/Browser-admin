import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 引入翻译文件
import zhJSON from './locales/zh.json';
import enJSON from './locales/en.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      zh: { translation: zhJSON },
      en: { translation: enJSON }
    },
    lng: 'zh', // 默认语言
    fallbackLng: 'zh', // 备用语言
    interpolation: {
      escapeValue: false // React 默认防止 XSS，这里不需要转义
    }
  });

export default i18n;