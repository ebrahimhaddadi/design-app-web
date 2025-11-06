import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useWindowSize } from '../../hooks/useWindowSize';
import styles from './AutoSlider.module.css';
// ایمپورت تصاویر
import image1 from "../../assets/images/1.png";
import image2 from "../../assets/images/2.png";
import image3 from "../../assets/images/3.png";
import image4 from "../../assets/images/4.png";

interface Slide {
  id: string;
  image: string;
  title: string;
  link?: string;
}

const DEFAULT_SLIDES: Slide[] = [
  { id: '1', image: image1, title: 'Project Alpha' },
  { id: '2', image: image2, title: 'Project Beta' },
  { id: '3', image: image3, title: 'Project Gamma' },
  { id: '4', image: image4, title: 'Project Delta' },
  // تکرار اولین عکس برای لوپ بی‌نهایت و نرم‌تر
  { id: '5', image: image1, title: 'Project Epsilon' },
];

interface Props {
  slides?: Slide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

const AutoSlider: React.FC<Props> = ({
  slides = DEFAULT_SLIDES,
  autoPlay = true,
  autoPlayInterval = 4000,
}) => {
  const data = useMemo(() => (slides.length > 0 ? slides : DEFAULT_SLIDES), [slides]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { width: windowWidth } = useWindowSize();
  const itemWidth = windowWidth ? Math.round(windowWidth * 0.78) : 0;
  const sideSpace = windowWidth ? Math.round((windowWidth - itemWidth) / 2) : 0;
  const itemHeight = itemWidth * 0.62;

  // --- تشخیص اسلاید فعال با Intersection Observer (بدون تغییر) ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newIndex = parseInt(entry.target.getAttribute('data-index') || '0', 10);
            setActiveIndex(newIndex);
          }
        });
      },
      {
        root: scrollerRef.current,
        threshold: 0.6,
      }
    );

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    return () => observer.disconnect();
  }, [data.length]);

  // --- پخش خودکار (اصلاح شده) ---
  useEffect(() => {
    if (!autoPlay || data.length <= 1 || !scrollerRef.current) return;

    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % data.length;
      
      const scroller = scrollerRef.current;
      if (scroller) {
        // محاسبه موقعیت اسکرول جدید
        // برای وسط‌چین کردن آیتم، باید به ابتدای آن آیتم اسکرول کنیم
        // موقعیت آیتم nام برابر است با n * عرض هر آیتم
        const newScrollLeft = nextIndex * itemWidth;

        scroller.scrollTo({
          left: newScrollLeft,
          behavior: 'smooth',
        });
      }

    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [activeIndex, autoPlay, autoPlayInterval, data.length, itemWidth]); // itemWidth را به وابستگی‌ها اضافه می‌کنیم


  return (
    <div
      className={styles.container}
      style={{
        '--item-width': `${itemWidth}px`,
        '--item-height': `${itemHeight}px`,
        '--side-space': `${sideSpace}px`,
        '--parallax-offset': `${itemWidth * 0.09}px`,
      } as React.CSSProperties}
    >
      <div className={styles.scroller} ref={scrollerRef}>
        {data.map((slide, index) => (
          <div
            key={slide.id}
            ref={(el) => (slideRefs.current[index] = el)}
            className={styles.slide}
            data-index={index}
          >
            <div
              className={styles.imageContainer}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          </div>
        ))}
      </div>
      <div className={styles.edgeMaskLeft} />
      <div className={styles.edgeMaskRight} />
    </div>
  );
};

export default AutoSlider;
