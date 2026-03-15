import i18n from 'i18next';
import type { Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';

// Eagerly bundle all locale JSONs at build time — no runtime HTTP fetching
const modules = import.meta.glob('./locales/**/*.json', { eager: true });

// Transform { './locales/en/translation.json': { default: {...} } }
// into     { en: { translation: {...} } }
const resources: Resource = {};
for (const path in modules) {
  const match = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/);
  if (match) {
    const [, lng, ns] = match;
    resources[lng] ??= {};
    resources[lng][ns] = (modules[path] as { default: object }).default;
  }
}

const savedLanguage = localStorage.getItem('language')?.replace(/^"|"$/g, '') ?? 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: 'en',
  ns: ['translation'],
  defaultNS: 'translation',
  interpolation: { escapeValue: false },
});

export default i18n;
