import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import styles from "./ActionButtons.module.css";

const ActionButtons = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      {/* دکمه طراحی داخلی */}
      <div className={styles.buttonWrapper}>
        <Link to="/designers" className={styles.actionButton}>
          {t("home.interior_design")}
        </Link>
      </div>

      {/* دکمه درخواست مشاوره */}
      <div className={styles.buttonWrapper}>
        <Link to="/request-design" className={styles.actionButton}>
          {t("home.request_for_advice")}
        </Link>
      </div>
    </div>
  );
};

export default ActionButtons;
