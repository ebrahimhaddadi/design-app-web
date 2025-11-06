import React from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView'; // هوک سفارشی
import styles from './Features.module.css';

const items = [
  "status.security-easeOfSelection",
  "status.ai-based",
  "status.realHomeAppliancesSelection",
  "status.connectionWithFamousIranianDesigners",
  "status.customerSentimentAnalysis",
  "status.appropriate-time-costEffective",
];

// مپ کردن ایندکس به کلاس انیمیشن
const animationClasses = [
  styles.fadeIn,
  styles.slideInLeft,
  styles.scaleUp,
  styles.rotateIn,
  styles.bounceIn,
  styles.slideInBottom,
];

export default function Features() {
  const { t } = useTranslation();
  // هر کامپوننت با یک بار دیده شدن انیمیشن را اجرا می‌کند
  const [ref, isInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div ref={ref} className={styles.container}>
      {items.map((key, index) => (
        <div
          key={index}
          className={`${styles.card} ${isInView ? animationClasses[index % animationClasses.length] : ''}`}
          style={{ transitionDelay: `${index * 150}ms` }} // تاخیر پله‌ای
        >
          <p className={styles.text}>{t(key)}</p>
        </div>
      ))}
    </div>
  );
}
