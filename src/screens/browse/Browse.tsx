// فایل: BrowsePage.tsx (نسخه بازنویسی شده برای نمایش مبل‌ها)

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./Browse.module.css";

// ۱. اینترفیس جدید برای آیتم‌های مبل
interface SofaItem {
  id: number;
  link: string;
  count: number;
  style: string;
  size: string;
  price: number;
  color: string;
  material: string;
}

// ۲. اینترفیس جدید برای فیلترها
interface FilterCriteria {
  style: string;
  size: string;
  color: string;
  material: string;
  minPrice: string; // برای input type="number" بهتر است string بماند
  maxPrice: string;
}

const BrowsePage: React.FC = () => {
  const { t } = useTranslation();

  // ۳. State ها برای فیلترها و داده‌ها بروز شدند
  const [filters, setFilters] = useState<FilterCriteria>({
    style: "",
    size: "",
    color: "",
    material: "",
    minPrice: "",
    maxPrice: "",
  });

  // State برای لیست‌های منحصر به فرد دراپ‌دان‌ها
  const [stylesList, setStylesList] = useState<string[]>([]);
  const [sizesList, setSizesList] = useState<string[]>([]);
  const [colorsList, setColorsList] = useState<string[]>([]);
  const [materialsList, setMaterialsList] = useState<string[]>([]);

  const [allItems, setAllItems] = useState<SofaItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<SofaItem[]>([]);
  const [loading, setLoading] = useState(false);

  // ۴. دریافت داده‌ها از json-server هنگام بالا آمدن کامپوننت
  useEffect(() => {
    fetchAllData();
  }, []); // فقط یکبار در اولین رندر اجرا می‌شود

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // آدرس endpoint به sofas تغییر کرد
      const response = await fetch(`http://localhost:3001/sofas`);
      const data: SofaItem[] = await response.json();

      setAllItems(data);
      setFilteredItems(data);

      // ۵. استخراج مقادیر منحصر به فرد برای دراپ‌دان‌های فیلتر
      setStylesList([...new Set(data.map((item) => item.style))]);
      setSizesList([...new Set(data.map((item) => item.size))]);
      setColorsList([...new Set(data.map((item) => item.color))]);
      setMaterialsList([...new Set(data.map((item) => item.material))]);
    } catch (error) {
      console.error("Error fetching sofa data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field: keyof FilterCriteria, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ۶. منطق جدید جستجو و فیلتر
  const handleSearch = () => {
    let filtered = [...allItems];

    // فیلترهای مبتنی بر انتخاب دقیق (Dropdown)
    if (filters.style) {
      filtered = filtered.filter((item) => item.style === filters.style);
    }
    if (filters.size) {
      filtered = filtered.filter((item) => item.size === filters.size);
    }
    if (filters.color) {
      filtered = filtered.filter((item) => item.color === filters.color);
    }
    if (filters.material) {
      filtered = filtered.filter((item) => item.material === filters.material);
    }

    // فیلتر محدوده قیمت
    const minPrice = parseFloat(filters.minPrice);
    const maxPrice = parseFloat(filters.maxPrice);

    if (!isNaN(minPrice)) {
      filtered = filtered.filter((item) => item.price >= minPrice);
    }
    if (!isNaN(maxPrice)) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
    }

    setFilteredItems(filtered);
  };

  const handleReset = () => {
    setFilters({
      style: "",
      size: "",
      color: "",
      material: "",
      minPrice: "",
      maxPrice: "",
    });
    setFilteredItems(allItems);
  };

  return (
    <div className={styles.container}>
      <div className={styles.backgroundGradient}></div>

      <div className={styles.mainContent}>
        <h1 className={styles.title}>{t("browse.sofa.title")}</h1>

        <div className={styles.filterSection}>
          <div className={styles.filterForm}>
            {/* -- ردیف فیلترها -- */}
            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.style")}
              </label>
              <select
                value={filters.style}
                onChange={(e) => handleFilterChange("style", e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">{t("browse.sofa.allStyles")}</option>
                {stylesList.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.size")}
              </label>
              <select
                value={filters.size}
                onChange={(e) => handleFilterChange("size", e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">{t("browse.sofa.allSizes")}</option>
                {sizesList.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.color")}
              </label>
              <select
                value={filters.color}
                onChange={(e) => handleFilterChange("color", e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">{t("browse.sofa.allColors")}</option>
                {colorsList.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.material")}
              </label>
              <select
                value={filters.material}
                onChange={(e) => handleFilterChange("material", e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">{t("browse.sofa.allMaterials")}</option>
                {materialsList.map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.minPrice")}
              </label>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                placeholder={t("browse.sofa.pricePlaceholder")}
                className={styles.filterInput}
              />
            </div>

            <div className={styles.filterField}>
              <label className={styles.filterLabel}>
                {t("browse.sofa.maxPrice")}
              </label>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                placeholder={t("browse.sofa.pricePlaceholder")}
                className={styles.filterInput}
              />
            </div>
          </div>

          <div className={styles.actionButtons}>
            <button onClick={handleSearch} className={styles.searchButton}>
              {t("browse.sofa.search")}
            </button>
            <button onClick={handleReset} className={styles.resetButton}>
              {t("browse.sofa.reset")}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className={styles.itemsContainer}>
          <div className={styles.resultsHeader}>
            <span className={styles.resultsCount}>
              {t("browse.sofa.resultsCount", { count: filteredItems.length })}
            </span>
          </div>

          {loading ? (
            <div className={styles.loadingSpinner}>
              <div className={styles.spinner}></div>
            </div>
          ) : filteredItems.length > 0 ? (
            <div className={styles.itemsGrid}>
              {filteredItems.map((item) => (
                <div key={item.id} className={styles.card}>
                  <h3 className={styles.cardTitle}>
                    {t("browse.sofa.sofaTitle", {
                      style: item.style,
                      size: item.size,
                    })}
                  </h3>
                  <p className={styles.cardText}>
                    <strong>{t("browse.sofa.price")}:</strong>{" "}
                    {item.price.toLocaleString()} {t("currency.toman")}
                  </p>
                  <p className={styles.cardText}>
                    <strong>{t("browse.sofa.color")}:</strong> {item.color}
                  </p>
                  <p className={styles.cardText}>
                    <strong>{t("browse.sofa.material")}:</strong>{" "}
                    {item.material}
                  </p>
                  <p className={styles.cardText}>
                    <strong>{t("browse.sofa.capacity")}:</strong> {item.count}{" "}
                    {t("browse.sofa.people")}
                  </p>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    {t("browse.sofa.viewProduct")}
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>{t("browse.sofa.noResults")}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrowsePage;
