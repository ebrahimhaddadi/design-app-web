import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './Sidebar.module.css';
import { navLinks } from '../../constants/navLinks';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useTranslation();

  return (
    <>
      <div
        className={`${styles.backdrop} ${isOpen ? styles.open : ''}`}
        onClick={onClose}
      />
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3>{t('drawer.menu')}</h3>
        </div>
        <nav className={styles.navList}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onClose} // بستن سایدبار با کلیک روی لینک
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
            >
              <span>{t(link.labelKey)}</span>
              {isActive && <div className={styles.activeBar} />}
            </NavLink>
          ))}
        </nav>
        <div className={styles.footer}>
          <div className={styles.footerLine} />
          <p>© {new Date().getFullYear()} Designer</p>
        </div>
      </aside>
    </>
  );
}
