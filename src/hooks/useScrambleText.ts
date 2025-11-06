import { useState, useRef, useCallback, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';

export const useScrambleText = (originalText: string) => {
  const [text, setText] = useState(originalText);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isAnimatingRef = useRef(false);
  const hasCompletedRef = useRef(false);

  // --- تغییر کلیدی: افکت برای ریست کردن هوک هنگام تغییر زبان ---
  useEffect(() => {
    // هرگاه متن اصلی (مثلا به خاطر تغییر زبان) عوض شد:
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    // 1. متن نمایش داده شده را به متن جدید و صحیح آپدیت کن
    setText(originalText);
    // 2. پرچم‌های وضعیت را ریست کن تا انیمیشن بتواند دوباره اجرا شود
    hasCompletedRef.current = false;
    isAnimatingRef.current = false;
  }, [originalText]); // این افکت فقط زمانی اجرا می‌شود که originalText تغییر کند

  const scramble = useCallback(() => {
    if (isAnimatingRef.current || hasCompletedRef.current) {
      return;
    }

    isAnimatingRef.current = true;
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      const newText = originalText
        .split('')
        .map((_, index) => {
          if (index < iteration) {
            return originalText[index];
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setText(newText);

      if (iteration >= originalText.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setText(originalText); // اطمینان از نمایش متن نهایی صحیح
        isAnimatingRef.current = false;
        hasCompletedRef.current = true;
      }

      iteration += 1 / 2;
    }, 40);
  }, [originalText]); // وابستگی به originalText برای بازسازی تابع در صورت نیاز

  useEffect(() => {
    // پاکسازی نهایی هنگام unmount شدن کامپوننت
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return { text, scramble };
};
