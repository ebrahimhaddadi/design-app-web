import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <button 
        onClick={() => changeLanguage('en')}
        disabled={i18n.language === 'en'}
      >
        English
      </button>
      <button 
        onClick={() => changeLanguage('fa')}
        disabled={i18n.language === 'fa'}
      >
        فارسی
      </button>
    </div>
  );
};

export default LanguageSwitcher;
