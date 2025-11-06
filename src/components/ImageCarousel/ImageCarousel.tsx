import React, { useRef, useState, useEffect } from "react";
import styles from "./ImageCarousel.module.css";

// ایمپورت تصاویر از پوشه assets
import image1 from "../../assets/images/Carpet.png";
import image2 from "../../assets/images/Curtain.png";
import image3 from "../../assets/images/tile.png";
import image4 from "../../assets/images/Waterfalls.png";
import image5 from "../../assets/images/sofa.png"; // فرض می‌کنیم این تصویر وجود دارد
import image6 from "../../assets/images/Blue-Bay-tower.jpeg"; // فرض می‌کنیم این تصویر وجود دارد

// هوک برای تشخیص اینکه آیا کامپوننت در دید کاربر هست یا نه
const useOnScreen = (ref: any, threshold = 0.1) => {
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

// داده‌های تصاویر
// نکته: نام فایل‌ها را با نام واقعی فایل‌های خود در پوشه assets مطابقت دهید
const imageData = [
  { id: 1, src: image1, alt: "توضیح تصویر اول" },
  { id: 2, src: image2, alt: "توضیح تصویر دوم" },
  { id: 3, src: image3, alt: "توضیح تصویر سوم" },
  { id: 4, src: image4, alt: "توضیح تصویر چهارم" },
  { id: 5, src: image5, alt: "توضیح تصویر پنجم" },
  { id: 6, src: image6, alt: "توضیح تصویر ششم" },
];

const ImageCarousel: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<number | null>(null);

  // داده‌های تکثیر شده برای لوپ بی‌نهایت
  const duplicatedImages = [...imageData, ...imageData];

  const isVisible = useOnScreen(sectionRef, 0.1);

  // تابع اسکرول دستی با دکمه‌ها
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const card = current.querySelector(`.${styles.card}`) as HTMLElement;
      if (!card) return;
      const scrollAmount = card.offsetWidth + 20; // 20px گپ بین کارت‌ها

      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // منطق پخش خودکار و لوپ بی‌نهایت (دقیقا مشابه قبل)
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const startAutoPlay = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        const { scrollLeft, scrollWidth, clientWidth } = scroller;

        const card = scroller.querySelector(`.${styles.card}`) as HTMLElement;
        const scrollAmount = card ? card.offsetWidth + 20 : 300;

        // اگر به نزدیکی انتهای لیست تکثیر شده رسیدیم
        if (scrollLeft >= scrollWidth / 2 - clientWidth) {
          scroller.scrollTo({ left: 0, behavior: "instant" });
        } else {
          scroller.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }, 3000); // هر ۳ ثانیه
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

    return () => stopAutoPlay();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.container} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>گالری تصاویر</h2>
        <div className={styles.navButtons}>
          <button
            onClick={() => scroll("left")}
            className={styles.navButton}
            aria-label="تصویر قبلی"
          >
            &#8249;
          </button>
          <button
            onClick={() => scroll("right")}
            className={styles.navButton}
            aria-label="تصویر بعدی"
          >
            &#8250;
          </button>
        </div>
      </div>

      <div className={styles.carouselWrapper}>
        <div ref={scrollContainerRef} className={styles.scrollContainer}>
          {duplicatedImages.map((image, index) => (
            <div
              key={`${image.id}-${index}`}
              className={styles.card}
              // انیمیشن ورود فقط برای ۶ آیتم اول
              style={{
                transitionDelay: `${(index % imageData.length) * 100}ms`,
              }}
            >
              <img src={image.src} alt={image.alt} className={styles.image} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;
