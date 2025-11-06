import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// وارد کردن فایل‌های ترجمه JSON
import en from './locales/en.json';
import fa from './locales/fa.json';

// تعریف منابع ترجمه
const resources = {
  en: { translation: en },
  fa: { translation: fa },
};

/**
 * یک تابع کمکی برای به‌روزرسانی جهت صفحه (LTR/RTL)
 * @param lng - کد زبان فعلی (مثلاً 'fa' یا 'en')
 */
const updatePageDirection = (lng: string) => {
  const isRTL = ['fa', 'ar'].includes(lng);
  // ویژگی dir را روی تگ <html> تنظیم می‌کند
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  // همچنین lang را برای SEO و دسترسی‌پذیری بهتر تنظیم می‌کنیم
  document.documentElement.lang = lng;
};


i18next
  // 1. افزونه تشخیص زبان مرورگر را اضافه می‌کنیم
  .use(LanguageDetector)
  // 2. i18next را به react-i18next متصل می‌کنیم
  .use(initReactI18next)
  .init({
    resources,
    // 3. زبان پیش‌فرض در صورتی که هیچ زبانی تشخیص داده نشود
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React از قبل در برابر XSS ایمن است
    },
    // 4. تنظیمات مربوط به LanguageDetector
    detection: {
      // ترتیب تشخیص زبان:
      // 1. localStorage (اگر کاربر قبلا زبانی انتخاب کرده)
      // 2. navigator (تنظیمات مرورگر)
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'], // انتخاب کاربر را در localStorage ذخیره کن
    },
  });

// 5. مدیریت RTL هنگام بارگذاری اولیه و تغییر زبان
// وقتی i18next مقداردهی اولیه شد، جهت صفحه را تنظیم کن
i18next.on('initialized', (options) => {
  updatePageDirection(i18next.language);
});

// هر بار که زبان تغییر کرد، جهت صفحه را دوباره تنظیم کن
i18next.on('languageChanged', (lng) => {
  updatePageDirection(lng);
  // معمولا نیازی به رفرش صفحه نیست، کامپوننت‌ها خودکار آپدیت می‌شوند
  // window.location.reload(); // فقط در صورت نیاز شدید این خط را فعال کنید
});

export default i18next;
