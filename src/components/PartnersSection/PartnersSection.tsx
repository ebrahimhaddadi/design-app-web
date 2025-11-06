import React from "react";
import { useTranslation } from "react-i18next";
import styles from "./PartnersSection.module.css";
import { partnersData } from "../../constants/partners"; // مسیر را بر اساس پروژه خود تنظیم کنید

type Props = {
  items?: any;
};

const PartnersSection: React.FC<Props> = ({ items = partnersData }) => {
  const { t } = useTranslation();

  return (
    <section className={styles.container}>
      {/* بخش متن در سمت چپ */}
      <div className={styles.textSide}>
        <h2 className={styles.title}>{t("partners2.title")}</h2>
        <p className={styles.description}>{t("partners2.description")}</p>
      </div>

      {/* بخش گرید لوگوها در سمت راست */}
      <div className={styles.gridSide}>
        <div className={styles.grid}>
          {items.map((partner) => (
            <a
              key={partner.id}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.tile}
              aria-label={`Visit ${partner.name}`}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className={styles.logo}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
