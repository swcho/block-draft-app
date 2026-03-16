import { Provider, useAtom } from 'jotai';
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import { App } from './App';
import { initAnalytics } from './analytics';
import i18n from './i18n';
import { languageAtom } from './store/atoms';

initAnalytics();

function I18nSync() {
  const [language] = useAtom(languageAtom);
  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);
  return null;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider>
      <HashRouter>
        <I18nSync />
        <App />
      </HashRouter>
    </Provider>
  </React.StrictMode>,
);
