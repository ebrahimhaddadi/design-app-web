import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

// ایمپورت همه کامپوننت‌های واقعی

import SearchBox from "../../components/SearchBox/SearchBox";
import FeaturedSlider from "../../components/FeaturedSlider/FeaturedSlider";
("../../components/FeaturedSlider/FeaturedSlider");
import ServicesOverview from "../../components/ServicesOverview/ServicesOverview";

import styles from "./Home.module.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import LoopingBanner from "../../components/LoopingBanner/LoopingBanner";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import AutoSlider from "../../components/AutoSlider/AutoSlider";
import StatsCards from "../../components/StatsCards/StatsCards";
import PartnersSection from "../../components/PartnersSection/PartnersSection";
import FeaturesCarousel from "../../components/FeaturesCarousel/FeaturesCarousel";
import ImageCarousel from "../../components/ImageCarousel/ImageCarousel";
import AudienceCards from "../../components/AudienceCards";
import Footer from "../../components/Footer/Footer";

// ... (بقیه کد Home.tsx مثل قبل باقی می‌ماند)

export default function Home() {
  const { t } = useTranslation();
  // ... (کدهای هوک‌ها و فانکشن‌ها)

  return (
    <div className={styles.homeContainer}>
      {/* ... (بخش Hero و FeaturedSlider) */}

      <main className={styles.mainContent}>
        {/* ... (بخش دکمه‌ها) */}

        {/* <SearchBox onSearch={(q, filters) => console.log(q, filters)} /> */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <HeroSection />
          <div>Place Logo</div>
          <FeaturedSlider />
        </div>

        <LoopingBanner
          itemsKey="home.looping_banner_items"
          displayTime={3000}
          fadeTime={700}
        />
        <div style={{ backgroundColor: "#2F6F8F" }}>
          <ActionButtons />
          <SearchBox />
          <AutoSlider />
          <ServicesOverview />
          <StatsCards />
          <PartnersSection />
          <FeaturesCarousel />
          <ImageCarousel />
          <AudienceCards />
          <Footer />

          {/* <section className={styles.featuresSection}>
            <h2>{t("home.features")}</h2>

            <h2>{t("home.product-diversity")}</h2>

            <h2>{t("home.who-uses-our-product")}</h2>
          </section> */}
        </div>
      </main>
    </div>
  );
}
