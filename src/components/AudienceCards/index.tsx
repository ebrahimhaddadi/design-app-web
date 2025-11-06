import React from 'react';
import { useTranslation } from 'react-i18next';
import { useScrambleText } from '../../hooks/useScrambleText';
import { useTriggerOnView } from '../../hooks/useTriggerOnView';
import styles from './AudienceCards.module.css';

// داده‌ها با کلیدهای ترجمه صحیح
const audienceData = [
  { id: 1, titleKey: 'audience.homeDecoration.title', descriptionKey: 'audience.homeDecoration.desc', gridArea: 'topLeft' },
  { id: 2, titleKey: 'audience.designCompanies.title', descriptionKey: 'audience.designCompanies.desc', gridArea: 'topRight' },
  { id: 3, titleKey: 'audience.freelanceDesigners.title', descriptionKey: 'audience.freelanceDesigners.desc', gridArea: 'middleLeft' },
  { id: 4, titleKey: 'audience.furnitureStore.title', descriptionKey: 'audience.furnitureStore.desc', gridArea: 'middleRight' },
  { id: 5, titleKey: 'audience.interiorDesign.title', descriptionKey: 'audience.interiorDesign.desc', gridArea: 'bottomCenter' },
];

const Card = ({ item }: { item: typeof audienceData[0] }) => {
  const { t } = useTranslation();
  
  // متن ترجمه شده را به هوک می‌دهیم. با تغییر زبان، این متغیر آپدیت شده و هوک ریست می‌شود.
  const originalTitle = t(item.titleKey);
  const { text: scrambledTitle, scramble } = useScrambleText(originalTitle);

  // انیمیشن زمانی اجرا می‌شود که 50% کارت دیده شود
  const cardRef = useTriggerOnView(scramble, { threshold: 0.5, triggerOnce: true });

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      className={styles.card}
      style={{ gridArea: item.gridArea }}
    >
      <h3 className={styles.cardTitle}>{scrambledTitle}</h3>
      <p className={styles.description}>{t(item.descriptionKey)}</p>
    </div>
  );
};

const AudienceCards = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.wrapper}>
      {/* استفاده از کلید ترجمه برای عنوان اصلی بخش */}
      <h2 className={styles.title}>{t('audience.sectionTitle')}</h2>
      <div className={styles.gridContainer}>
        {audienceData.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default AudienceCards;
