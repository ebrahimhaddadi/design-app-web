import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useWindowSize } from "../../hooks/useWindowSize"; // مسیر هوک را اصلاح کنید
import SearchIcon from "../Icons/SearchIcon"; // مسیر آیکون را اصلاح کنید
import styles from "./SearchBox.module.css";

type Props = {
  onSearch?: (query: string, filters: string[]) => void;
};

const SearchBox: React.FC<Props> = ({ onSearch }) => {
  const { t } = useTranslation();
  const { width } = useWindowSize();
  const isLarge = width ? width >= 992 : true; // Breakpoint را می‌توانید تغییر دهید

  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const filters = useMemo(
    () => [
      { key: "interiorDesign", label: t("search.interiorDesign") },
      { key: "furniture", label: t("search.furniture") },
      { key: "architecture", label: t("search.architecture") },
    ],
    [t]
  );

  const toggleFilter = (key: string) =>
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query.trim(), activeFilters);
  };

  // بخش اینپوت جستجو
  const InputComponent = (
    <div className={styles.inputWrapper}>
      <SearchIcon className={styles.searchIcon} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`${t("search.search")}...`}
        className={styles.inputField}
      />
      {query.length > 0 && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className={styles.clearButton}
          aria-label={t("search.clear") as string}
        >
          &times;
        </button>
      )}
    </div>
  );

  // بخش دکمه‌های فیلتر
  const FilterChips = (
    <div className={styles.filtersWrapper}>
      {filters.map((filter) => {
        const isActive = activeFilters.includes(filter.key);
        return (
          <button
            key={filter.key}
            type="button"
            onClick={() => toggleFilter(filter.key)}
            className={`${styles.filterChip} ${isActive ? styles.active : ""}`}
            aria-pressed={isActive}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );

  // دکمه اصلی جستجو
  const SearchButton = (
    <button type="submit" className={styles.searchButton}>
      {t("search.search")}
    </button>
  );

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      {isLarge ? (
        // چیدمان دسکتاپ
        <>
          {InputComponent}
          {FilterChips}
          {SearchButton}
        </>
      ) : (
        // چیدمان موبایل
        <>
          <div className={styles.mobileTopRow}>
            {InputComponent}
            {SearchButton}
          </div>
          {FilterChips}
        </>
      )}
    </form>
  );
};

export default SearchBox;
