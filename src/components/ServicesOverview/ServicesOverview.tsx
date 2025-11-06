import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import ServiceIcon from "../ServiceIcon/ServiceIcon"; // مسیر را بررسی و اصلاح کنید
import styles from "./ServicesOverview.module.css";

// نوع آیکون را با نام‌های جدید هماهنگ می‌کنیم
type IconName = "interior-design" | "architecture" | "store" | "consultation";

type Service = {
  id: string;
  icon: IconName;
  baseKey: string; // کلید پایه برای دسترسی به title و summary
  href: string;
};

// داده‌های جدید بر اساس درخواست شما و با استفاده از کلیدهای ترجمه
const ourServices: Service[] = [
  {
    id: "1",
    icon: "interior-design",
    baseKey: "services.interiorDesign",
    href: "/services/interior-design",
  },
  {
    id: "2",
    icon: "architecture",
    baseKey: "services.architecture",
    href: "/services/architecture",
  },
  {
    id: "3",
    icon: "store",
    baseKey: "services.store",
    href: "/services/store",
  },
  {
    id: "4",
    icon: "consultation",
    baseKey: "services.consultation",
    href: "/services/consultation",
  },
];

interface Props {
  services?: Service[];
}

const ServicesOverview: React.FC<Props> = ({ services = ourServices }) => {
  const { t } = useTranslation();

  return (
    <section className={styles.container}>
      <h2 className={styles.mainTitle}>{t("services.sectionTitle")}</h2>

      <div className={styles.servicesRow}>
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`${styles.serviceCard} ${
              index === services.length - 1 ? styles.lastCard : ""
            }`}
          >
            <div className={styles.contentWrapper}>
              {/* محتوای همیشه قابل مشاهده */}
              <div className={styles.visibleContent}>
                <div className={styles.iconWrapper}>
                  <ServiceIcon name={service.icon} className={styles.icon} />
                </div>
                {/* عنوان از کلید پایه خوانده می‌شود */}
                <h3 className={styles.cardTitle}>
                  {t(`${service.baseKey}.title`)}
                </h3>
              </div>

              {/* محتوایی که با هاور نمایش داده می‌شود */}
              <div className={styles.hiddenContent}>
                {/* خلاصه از کلید پایه خوانده می‌شود */}
                <p className={styles.summary}>
                  {t(`${service.baseKey}.summary`)}
                </p>
                <Link to={service.href} className={styles.readMoreLink}>
                  {t("common.readMore")}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesOverview;
