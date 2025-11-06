import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './LoopingBanner.module.css';

// تعریف نوع داده برای هر آیتم بنر
interface BannerItem {
  key: string;
  title: string;
  button_text: string;
  button_color: string;
}

// تعریف پراپ‌های ورودی کامپوننت
interface LoopingBannerProps {
  // به جای دریافت آیتم‌ها، کلید اصلی را دریافت می‌کنیم
  itemsKey: string; 
  displayTime?: number;
  fadeTime?: number;
}

const LoopingBanner: React.FC<LoopingBannerProps> = ({ 
  itemsKey, 
  displayTime = 2500, // 2.5 ثانیه نمایش
  fadeTime = 500       // 0.5 ثانیه انیمیشن محو شدن
}) => {
  const { t } = useTranslation();
  
  // آیتم‌ها را با استفاده از i18next و کلید ورودی دریافت می‌کنیم
  // آپشن returnObjects: true باعث می‌شود کل آرایه/آبجکت از json خوانده شود
  const sections = t(itemsKey, { returnObjects: true }) as BannerItem[];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // اگر آیتمی وجود نداشت یا فقط یکی بود، تایمر را اجرا نکن
    if (!sections || sections.length <= 1) {
      return;
    }

    // تایمر برای شروع انیمیشن محو شدن
    const fadeOutTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, displayTime);
    
    // تایمر برای تغییر محتوا بعد از اتمام انیمیشن
    const changeContentTimer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sections.length);
      setIsFadingOut(false); // ریست کردن وضعیت برای انیمیشن fadeIn بعدی
    }, displayTime + fadeTime);

    // پاکسازی تایمرها در زمان unmount شدن کامپوننت
    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(changeContentTimer);
    };
  }, [currentIndex, sections, displayTime, fadeTime]);

  // اگر هنوز آیتم‌ها لود نشده‌اند یا آرایه خالی است، چیزی نمایش نده
  if (!Array.isArray(sections) || sections.length === 0) {
    return null; 
  }

  const currentSection = sections[currentIndex];

  return (
    <div className={styles.container}>
      <div 
        key={currentIndex} // کلید برای ری‌رندر شدن محتوا و اجرای انیمیشن fadeIn
        className={styles.content}
        style={{ animationDuration: `${fadeTime}ms` }}
      >
        <h2 className={styles.title}>{currentSection.title}</h2>
        <button 
          className={styles.button} 
          style={{ backgroundColor: currentSection.button_color }}
        >
          {currentSection.button_text}
        </button>
      </div>
    </div>
  );
};

export default LoopingBanner;
