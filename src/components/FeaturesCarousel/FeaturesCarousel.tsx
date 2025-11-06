import React, { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./FeaturesCarousel.module.css";
import { featuresData } from "./../../constants/features"; // مسیر را تنظیم کنید

// هوک useOnScreen (بدون تغییر، عالی است)
const useOnScreen = (ref: React.RefObject<HTMLElement>, threshold = 0.1) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold]);

  return isIntersecting;
};

// --- کامپوننت اصلی ---
const FeaturesCarousel: React.FC = () => {
  const { t } = useTranslation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null); // برای مدیریت اینتروال

  // داده‌های تکثیر شده برای لوپ بی‌نهایت
  const duplicatedFeatures = [...featuresData, ...featuresData];

  // هوک برای تشخیص نمایش کامپوننت در صفحه
  const isVisible = useOnScreen(sectionRef, 0.1); // وقتی ۱۰٪ دیده شد، پخش خودکار شروع می‌شود

  // تابع اسکرول دستی با دکمه‌ها
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      // اسکرول به اندازه عرض یک کارت + گپ
      const card = current.querySelector(`.${styles.card}`) as HTMLElement;
      if (!card) return;
      const scrollAmount = card.offsetWidth + 20; // 20px گپ بین کارت‌ها

      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // --- منطق پخش خودکار و لوپ بی‌نهایت ---
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const startAutoPlay = () => {
      // اگر از قبل در حال اجرا بود، متوقفش کن
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        const { scrollLeft, scrollWidth, clientWidth } = scroller;

        // محاسبه عرض یک کارت
        const card = scroller.querySelector(`.${styles.card}`) as HTMLElement;
        const scrollAmount = card ? card.offsetWidth + 20 : 300; // 300 یک مقدار پیش‌فرض

        // اگر به انتهای لیست تکثیر شده رسیدیم
        if (scrollLeft >= scrollWidth / 2 - clientWidth) {
          // به صورت آنی به ابتدا برگرد
          scroller.scrollTo({ left: 0, behavior: "instant" });
        } else {
          // در غیر این صورت، به نرمی به آیتم بعدی برو
          scroller.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }, 3000); // هر ۳ ثانیه یک آیتم
    };

    const stopAutoPlay = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    if (isVisible) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }

    // پاکسازی در زمان unmount شدن کامپوننت
    return () => stopAutoPlay();
  }, [isVisible]); // این افکت فقط با تغییر isVisible اجرا می‌شود

  return (
    <section
      ref={sectionRef}
      className={`${styles.container} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>{t("features.title")}</h2>
        <div className={styles.navButtons}>
          <button
            onClick={() => scroll("left")}
            className={styles.navButton}
            aria-label={t("features.previous_aria_label", "Previous features")}
          >
            &#8249;
          </button>
          <button
            onClick={() => scroll("right")}
            className={styles.navButton}
            aria-label={t("features.next_aria_label", "Next features")}
          >
            &#8250;
          </button>
        </div>
      </div>

      <div className={styles.carouselWrapper}>
        <div ref={scrollContainerRef} className={styles.scrollContainer}>
          {duplicatedFeatures.map((feature: any, index: number) => (
            <div
              key={`${feature.id}-${index}`} // کلید باید منحصر به فرد باشد
              className={styles.card}
              // انیمیشن ورود فقط برای آیتم‌های اصلی
              style={{
                transitionDelay: `${(index % featuresData.length) * 100}ms`,
              }}
            >
              <p className={styles.text}>{t(feature.textKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesCarousel;
