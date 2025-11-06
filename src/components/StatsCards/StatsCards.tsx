import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './StatsCards.module.css';
import { statsItems } from '../../constants/stats'; // مسیر را بر اساس ساختار پروژه خود تنظیم کنید

type StatItem = {
  id: string | number;
  titleKey: string;
  value: string;
  captionKey: string;
  icon?: string;
};

type Props = { 
  items?: StatItem[];
};

const StatsCards: React.FC<Props> = ({ items = statsItems }) => {
  const { t } = useTranslation();

  return (
    <section className={styles.container}>
      {items.map((item:any) => (
        <div key={item.id} className={styles.cardWrapper}>
          <div className={styles.cardContent}>
            <header className={styles.header}>
              <h3 className={styles.title}>{t(item.titleKey)}</h3>
              <span className={styles.icon}>{item.icon ?? '📈'}</span>
            </header>
            <p className={styles.value}>{item.value}</p>
            <p className={styles.caption}>{t(item.captionKey)}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default StatsCards;
