import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 1. لایه اصلی برنامه را وارد کنید (فرض می‌کنیم در مسیر زیر است)
// شما باید این کامپوننت را بر اساس راهنمایی قبلی بسازید
import MainLayout from "../layouts/MainLayout";

// 2. تمام صفحات (screens) خود را وارد کنید
import Home from "../screens/home/Home";
import About from "../screens/about/About";
import Ai from "../screens/ai/Ai";
import ContactUs from "../screens/contact/ContactUs";
import Designers from "../screens/designers/Designers";
import Projects from "../screens/projects/Projects";
import RequestDesign from "../screens/requestDesign/RequestDesign";
import Services from "../screens/services/Services";
import BrowsePage from "../screens/browse/Browse";
// ... هر صفحه دیگری که دارید

// کامپوننت NotFound برای مسیرهای نامعتبر
const NotFound = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>404 - Page Not Found</h1>
    <p>Sorry, the page you are looking for does not exist.</p>
  </div>
);

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 3. تعریف روت اصلی که از MainLayout استفاده می‌کند */}
        <Route path="/" element={<MainLayout />}>
          {/* 4. ریدایرکت از مسیر ریشه "/" به "/home" */}
          <Route index element={<Navigate to="/home" replace />} />

          {/* 5. تعریف روت‌های فرزند که در Outlet نمایش داده می‌شوند */}
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="ai" element={<Ai />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="designers" element={<Designers />} />
          <Route path="projects" element={<Projects />} />
          <Route path="request-design" element={<RequestDesign />} />
          <Route path="services" element={<Services />} />
          <Route path="browse" element={<BrowsePage />} />

          {/* ... سایر روت‌ها را به همین شکل اضافه کنید */}

          {/* 6. روت wildcard برای صفحات 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
