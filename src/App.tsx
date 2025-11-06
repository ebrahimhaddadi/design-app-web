import { useEffect, useState } from "react";

import "./App.css";
import { I18nextProvider, useTranslation } from "react-i18next";
import i18next from "./i18n";
import AppRoutes from "./routes/AppRoute";

function App() {
  const [count, setCount] = useState(0);
  const { i18n } = useTranslation();

  // این هوک با هر بار تغییر زبان، جهت کل صفحه را عوض می‌کند
  useEffect(() => {
    // فرض شده زبان فارسی با کد 'fa' است
    const dir = i18n.dir(i18n.language); // یا i18n.language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.lang = i18n.language;
  }, [i18n, i18n.language]);

  return (
    <I18nextProvider i18n={i18next}>
      <AppRoutes />
    </I18nextProvider>
  );
}

export default App;
