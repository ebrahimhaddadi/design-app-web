import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ایمپورت تصاویر
import image1 from "../../assets/images/1.png";
import image2 from "../../assets/images/2.png";
import image3 from "../../assets/images/3.png";
import image4 from "../../assets/images/4.png";

// ایمپورت استایل‌ها
import styles from "./FeaturedSlider.module.css";

// 1. داده‌ها را برای اضافه کردن badge به‌روز می‌کنیم
const slides = [
  {
    id: 1,
    image: image1,
    title: "Eivan Properties",
    badge: "Real Estate",
    link: "/projects/1",
  },
  {
    id: 2,
    image: image2,
    title: "Urban Oasis",
    badge: "Residential",
    link: "/projects/2",
  },
  {
    id: 3,
    image: image3,
    title: "Seaside Villa",
    badge: "Luxury",
    link: "/projects/3",
  },
  {
    id: 4,
    image: image4,
    title: "Mountain Retreat",
    badge: "Vacation Home",
    link: "/projects/4",
  },
  {
    id: 5,
    image: image1,
    title: "Eivan Properties II",
    badge: "Commercial",
    link: "/projects/5",
  },
  {
    id: 6,
    image: image2,
    title: "Urban Oasis II",
    badge: "Residential",
    link: "/projects/6",
  },
  {
    id: 7,
    image: image3,
    title: "Seaside Villa II",
    badge: "Luxury",
    link: "/projects/7",
  },
];

const ITEM_WIDTH_PERCENT = 78;

// تابع کمکی interpolate (بدون تغییر)
const interpolate = (
  value: number,
  inputRange: number[],
  outputRange: (number | string)[],
  extrapolate: "clamp" | "identity" = "clamp"
): number | string => {
  const [inputMin, inputMax] = inputRange;
  const [outputMin, outputMax] = outputRange;
  if (extrapolate === "clamp") {
    if (value < inputMin) value = inputMin;
    if (value > inputMax) value = inputMax;
  }
  const inVal = value - inputMin;
  const inRange = inputMax - inputMin;
  if (typeof outputMin === "string" || typeof outputMax === "string") {
    const unit = String(outputMin).replace(/[0-9.-]/g, "");
    const outMinNum = parseFloat(String(outputMin));
    const outMaxNum = parseFloat(String(outputMax));
    const outRange = outMaxNum - outMinNum;
    const result = outMinNum + (inVal / inRange) * outRange;
    return `${result}${unit}`;
  }
  const outRange = Number(outputMax) - Number(outputMin);
  return Number(outputMin) + (inVal / inRange) * outRange;
};

export default function FeaturedSlider() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const itemWidthRef = useRef(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // ... (هوک‌های useEffect بدون تغییر باقی می‌مانند)
  useEffect(() => {
    if (scrollContainerRef.current) {
      itemWidthRef.current =
        scrollContainerRef.current.clientWidth * (ITEM_WIDTH_PERCENT / 100);
    }
    const handleResize = () => {
      if (scrollContainerRef.current) {
        itemWidthRef.current =
          scrollContainerRef.current.clientWidth * (ITEM_WIDTH_PERCENT / 100);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      setScrollPosition(scrollContainerRef.current.scrollLeft);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (itemWidthRef.current > 0) {
        const newIndex = Math.round(scrollPosition / itemWidthRef.current);
        setActiveIndex(newIndex);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [scrollPosition]);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          left: nextIndex * itemWidthRef.current,
          behavior: "smooth",
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <div className={styles.container}>
      <div
        ref={scrollContainerRef}
        className={styles.scrollContainer}
        onScroll={handleScroll}
      >
        <div className={styles.spacer} />

        {slides.map((slide, i) => {
          const ITEM_WIDTH = itemWidthRef.current;
          const inputRange = [
            (i - 2) * ITEM_WIDTH,
            (i - 1) * ITEM_WIDTH,
            i * ITEM_WIDTH,
            (i + 1) * ITEM_WIDTH,
            (i + 2) * ITEM_WIDTH,
          ];

          const scale = Number(
            interpolate(scrollPosition, inputRange.slice(1, 4), [0.9, 1, 0.9])
          );
          const translateY = Number(
            interpolate(scrollPosition, inputRange.slice(1, 4), [10, 0, 10])
          );
          const opacity = Number(
            interpolate(
              scrollPosition,
              inputRange.slice(0, 5),
              [0.65, 0.8, 1, 0.8, 0.65]
            )
          );
          const rotateY = String(
            interpolate(scrollPosition, inputRange.slice(0, 5), [
              "8deg",
              "4deg",
              "0deg",
              "-4deg",
              "-8deg",
            ])
          );
          const parallax = Number(
            interpolate(scrollPosition, inputRange.slice(1, 4), [
              -ITEM_WIDTH * 0.03,
              0,
              ITEM_WIDTH * 0.03,
            ])
          );
          const zIndex =
            i === activeIndex ? 3 : Math.abs(i - activeIndex) === 1 ? 2 : 1;

          const contentOpacity = Number(
            interpolate(
              scrollPosition,
              inputRange.slice(1, 4),
              [0, 1, 0],
              "clamp"
            )
          );
          const pointerEvents = contentOpacity > 0.95 ? "auto" : "none";

          return (
            <div
              key={slide.id}
              className={styles.card}
              style={{
                opacity,
                zIndex,
                transform: `perspective(1000px) translateY(${translateY}px) scale(${scale}) rotateY(${rotateY})`,
              }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={styles.image}
                style={{ transform: `translateX(${parallax}px)` }}
              />
              <div className={styles.overlay} />

              {/* 2. لینک وسط حذف شد */}

              {/* عنوان و badge پایین-چپ */}
              <div
                className={styles.bottomContent}
                style={{ opacity: contentOpacity }}
              >
                <h3 className={styles.title}>{slide.title}</h3>
                {/* 3. بج جدید را اینجا اضافه می‌کنیم */}
                {slide.badge && (
                  <div
                    className={styles.badge}
                    style={{ pointerEvents: pointerEvents }}
                    onClick={() => navigate(slide.link)}
                  >
                    {slide.badge}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className={styles.spacer} />
      </div>
    </div>
  );
}
