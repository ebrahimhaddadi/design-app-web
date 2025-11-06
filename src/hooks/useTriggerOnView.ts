import { useEffect, useRef } from 'react';

// گزینه‌های Observer
interface Options extends IntersectionObserverInit {
  triggerOnce?: boolean;
}

/**
 * هوکی که یک تابع را هنگام نمایان شدن یک المان در ویوپورت اجرا می‌کند.
 * @param onIntersect تابعی که باید هنگام مشاهده اجرا شود.
 * @param options تنظیمات IntersectionObserver و گزینه triggerOnce.
 * @returns یک ref که باید به المان JSX متصل شود.
 */
export const useTriggerOnView = (
  onIntersect: () => void,
  options: Options = { triggerOnce: true, threshold: 0.1 }
) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !onIntersect) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // اگر المان در حال ورود به صفحه است
        if (entry.isIntersecting) {
          onIntersect(); // تابع مورد نظر را اجرا کن
          // اگر گفته شده فقط یک بار اجرا شود، observer را غیرفعال کن
          if (options.triggerOnce) {
            observer.unobserve(element);
          }
        }
      },
      options
    );

    observer.observe(element);

    // پاکسازی هنگام unmount شدن کامپوننت
    return () => observer.disconnect();
  }, [onIntersect, options]);

  return ref;
};
