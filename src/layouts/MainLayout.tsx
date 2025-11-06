import { Outlet } from 'react-router-dom'; // ❗️ این import بسیار مهم است
import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar'; // مسیر را چک کنید
import Sidebar from '../components/Sidebar/Sidebar'; // مسیر را چک کنید
import { useWindowSize } from '../hooks/useWindowSize'; // مسیر را چک کنید
import styles from './MainLayout.module.css'; // فرض بر وجود این فایل است

export default function MainLayout() {
  const { width } = useWindowSize();
  const isLargeScreen = width >= 768;
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles.layoutContainer}>
      <Navbar
        isLargeScreen={isLargeScreen}
        onMenuClick={() => setSidebarOpen(true)}
      />
      {!isLargeScreen && (
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      )}
      <main className={styles.content}>
        {/* 👇👇👇 این بخش حیاتی است! صفحات شما اینجا رندر می‌شوند */}
        <Outlet />
      </main>
      {/* می‌توانید یک Footer هم اینجا اضافه کنید که در همه صفحات تکرار شود */}
    </div>
  );
}
