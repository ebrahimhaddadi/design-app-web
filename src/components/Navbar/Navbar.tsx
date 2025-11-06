import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Navbar.module.css";
import { navLinks } from "../../constants/navLinks"; // یک فایل برای نگهداری لینک‌ها
import { Menu } from "react-feather"; // آیکون همبرگری از react-feather
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

interface NavbarProps {
  isLargeScreen: boolean;
  onMenuClick: () => void;
}

export default function Navbar({ isLargeScreen, onMenuClick }: NavbarProps) {
  const { t } = useTranslation();

  return (
    <nav className={styles.navbar}>
      <div style={{ display: "flex", flexDirection: "row" }}>
        <LanguageSwitcher />

        <div className={styles.logo}>
          <NavLink to="/home">Designer</NavLink>
        </div>
      </div>

      {isLargeScreen ? (
        <ul className={styles.navList}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.navLink} ${styles.active}`
                    : styles.navLink
                }
              >
                {t(link.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
      ) : (
        <button className={styles.menuButton} onClick={onMenuClick}>
          <Menu size={24} color="var(--text)" />
        </button>
      )}
    </nav>
  );
}
