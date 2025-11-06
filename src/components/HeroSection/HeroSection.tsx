import React from 'react';
import { useTranslation } from 'react-i18next';
import {useWindowSize} from '../../hooks/useWindowSize'; // فرض می‌کنیم هوک useWindowSize را دارید
import styles from './HeroSection.module.css';

const HeroSection = () => {
  const { t } = useTranslation();
  const { width } = useWindowSize();
  const isLarge = width >= 768;

  // استایل داینامیک برای عرض کامپوننت
  const sideStyle = {
    width: isLarge ? '30%' : '100%',
  };

  return (
    <div style={sideStyle} className={styles.side}>
      <h1 className={styles.h1}>
        {t("home.by-using-the-latest-technologies-to")}
      </h1>
      <p className={styles.p}>
        {t("home.we-help-you-to-be-more-comfortable-and")}
      </p>
      <p className={styles.p}>
        {t("home.high-quality-for-a-safe-and-secure-home")}
      </p>
      <p className={styles.p}>
        {t("home.make-a-beautiful-decision")}
      </p>
      {/* 
        در صورت نیاز می‌توانید دکمه فراخوان به عمل (CTA) را فعال کنید:
        <button className={styles.cta}>
          Explore More
        </button> 
      */}
    </div>
  );
};

export default HeroSection;
