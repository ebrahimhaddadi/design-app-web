// فایل: src/components/Footer/Footer.tsx (نسخه نهایی با حذف نقطه‌ها)
import React from "react";
import { useTranslation } from "react-i18next";
import styles from "./Footer.module.css";

// وارد کردن تصاویر
import instagramIcon from "../../assets/images/instagram.png";
import telegramIcon from "../../assets/images/telegram.png";
import whatsappIcon from "../../assets/images/whatsapp.png";
import locationIcon from "../../assets/images/location.png";
import phoneIcon from "../../assets/images/phone.png";
import emailIcon from "../../assets/images/email.png";
import googleBadge from "../../assets/images/google.png";
import appleBadge from "../../assets/images/apple.png";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles.container}>
      <div className={styles.columns}>
        {/* ستون ۱: Why Choose Us? (نقطه‌ها حذف شدند) */}
        <div className={styles.column}>
          <h3 className={styles.companyTitle}>
            {t("footer2.whyUsTitle", "Why Choose Us?")}
          </h3>
          <p className={styles.description}>
            {t(
              "footer2.yourDataConfidential",
              "Your Data Remains Confidential"
            )}
          </p>
          <p className={styles.description}>
            {t("footer2.latestTech", "Using the Latest Technology")}
          </p>
          <p className={styles.description}>
            {t("footer2.customerAssurance", "Customer Assurance")}
          </p>
          <p className={styles.description}>
            {t("footer2.nextText", "Next Text")}
          </p>

          <div className={styles.socialIcons}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconWrapper}
            >
              <img
                src={instagramIcon}
                alt="Instagram"
                className={styles.iconImage}
              />
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconWrapper}
            >
              <img
                src={telegramIcon}
                alt="Telegram"
                className={styles.iconImage}
              />
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconWrapper}
            >
              <img
                src={whatsappIcon}
                alt="WhatsApp"
                className={styles.iconImage}
              />
            </a>
          </div>
        </div>

        {/* ستون ۲: لینک‌های سریع */}
        <div className={styles.column}>
          <h3 className={styles.sectionTitle}>
            {t("footer2.quickLinks", "quick Links")}
          </h3>
          <a href="/logo" className={styles.link}>
            Logo
          </a>
          <a href="/contact" className={styles.link}>
            {t("footer2.contactUsLink", "Contact Us")}
          </a>
          <a href="/about" className={styles.link}>
            {t("footer2.aboutUs", "About Us")}
          </a>
          <a href="/projects" className={styles.link}>
            {t("footer2.projects", "Projects")}
          </a>
        </div>

        {/* ستون ۳: ستون بدون عنوان */}
        <div className={styles.column}>
          <h3
            className={styles.sectionTitle}
            style={{ visibility: "hidden", marginBottom: "10px" }}
          >
            &nbsp;
          </h3>
          <p className={styles.infoText}>
            {t("footer2.addressLabel", "Address")}
          </p>
          <p className={styles.infoText}>{t("footer2.emailLabel", "Email")}</p>
          <p className={styles.infoText}>
            {t("footer2.phoneLabel", "Phone Number")}
          </p>
        </div>

        {/* ستون ۴: اطلاعات تماس */}
        <div className={styles.column}>
          <h3 className={styles.sectionTitle}>
            {t("footer2.contactUsTitle", "Contact Us")}
          </h3>

          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <img
                src={locationIcon}
                alt="Location"
                className={styles.iconImage}
              />
            </div>
            <p className={styles.contactText}>
              {t("footer2.addressValue", "Your Company Address")}
            </p>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <img src={phoneIcon} alt="Phone" className={styles.iconImage} />
            </div>
            <p className={styles.contactText}>
              {t("footer2.phoneValue", "۰۲۱-۱۲۳۴۵۶۷۸")}
            </p>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <img src={emailIcon} alt="Email" className={styles.iconImage} />
            </div>
            <p className={styles.contactText}>
              {t("footer2.emailValue", "info@yourdomain.com")}
            </p>
          </div>

          <div className={styles.badgesRow}>
            <a href="#" className={styles.badgeWrap}>
              <img
                src={googleBadge}
                alt="Get it on Google Play"
                className={styles.storeBadge}
              />
            </a>
            <a href="#" className={styles.badgeWrap}>
              <img
                src={appleBadge}
                alt="Download on the App Store"
                className={styles.storeBadge}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
