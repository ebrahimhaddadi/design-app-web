// فایل: RequestDesign.tsx (نسخه وب با React.js)

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"; // برای ناوبری
import styles from "./RequestDesign.module.css"; // استایل‌های محلی

// داده‌ها بدون تغییر باقی می‌مانند
type Option = { id: string; key: string };
const OPTIONS: Option[] = [
  { id: "house", key: "request_design.options.house" },
  { id: "store", key: "request_design.options.store" },
  { id: "gym", key: "request_design.options.gym" },
  { id: "hall", key: "request_design.options.hall" },
  { id: "villa", key: "request_design.options.villa" },
  { id: "open_space", key: "request_design.options.open_space" },
  { id: "cafe_rest", key: "request_design.options.cafe_rest" },
  { id: "pool", key: "request_design.options.pool" },
  { id: "expo", key: "request_design.options.expo" },
  { id: "office", key: "request_design.options.office" },
];

interface RequestDesignProps {
  onChange?: (selectedIds: string[]) => void;
}

const RequestDesign: React.FC<RequestDesignProps> = ({ onChange }) => {
  const { t } = useTranslation();
  const navigate = useNavigate(); // هوک برای ناوبری
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      // فراخوانی onChange با لیست id های انتخاب شده
      onChange?.(Object.keys(next).filter((k) => next[k]));
      return next;
    });
  };

  const handleNavigateToBrowse = () => {
    navigate("/browse"); // آدرس صفحه مرور مبل‌ها
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{t("request_design2.title")}</h2>

      <div className={styles.list}>
        {OPTIONS.map((opt) => {
          const value = !!checked[opt.id];
          return (
            // استفاده از label برای دسترسی‌پذیری بهتر
            <label key={opt.id} className={styles.item}>
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle(opt.id)}
                className={styles.checkbox}
              />
              <span className={styles.itemText}>{t(opt.key)}</span>
            </label>
          );
        })}
      </div>

      {/* دکمه جدید برای ناوبری به صفحه مرور */}
      <div className={styles.buttonContainer}>
        <button
          className={styles.browseButton}
          onClick={handleNavigateToBrowse}
        >
          {t("request_design.browse_button")}
        </button>
      </div>
    </div>
  );
};

export default RequestDesign;
