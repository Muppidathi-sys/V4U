import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations, interpolate } from './translations.js';
import { OTHER_SERVICE_OPTION } from '../data/services.js';
import { OTHER_AREA_OPTION } from '../data/serviceAreas.js';

const STORAGE_KEY = 'v4u_lang';
const DEFAULT_LANG = 'en';

const LanguageContext = createContext(null);

function readInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ta') {
      return saved;
    }
  } catch {
    // localStorage may be unavailable in private browsing or restricted contexts
  }
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLanguage);

  const setLang = (nextLang) => {
    if (nextLang !== 'en' && nextLang !== 'ta') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors gracefully
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const t = translations[lang] || translations.en;

    const getCategoryText = (category) => {
      if (!category) return { name: '', shortName: '', description: '' };
      const localized = t.categories[category.id];
      return {
        name: localized?.name || category.name,
        shortName: localized?.shortName || category.shortName,
        description: localized?.description || category.description,
      };
    };

    const getCategoryNameByCanonical = (canonicalName, categoriesList) => {
      if (!canonicalName) return '';
      const matched = categoriesList.find((cat) => cat.name === canonicalName);
      if (!matched) return canonicalName;
      return t.categories[matched.id]?.name || canonicalName;
    };

    const getServiceLabel = (categoryId, serviceName) => {
      if (!serviceName) return '';
      if (serviceName === OTHER_SERVICE_OPTION) {
        return t.otherServiceLabel;
      }
      if (serviceName.startsWith('Other: ')) {
        return `${t.otherServiceLabel}: ${serviceName.slice(7)}`;
      }
      const localized = t.categories[categoryId]?.services?.[serviceName];
      return localized || serviceName;
    };

    const getAreaLabel = (areaName) => {
      if (!areaName) return '';
      if (areaName === OTHER_AREA_OPTION) {
        return t.otherAreaLabel;
      }
      return t.areas[areaName] || areaName;
    };

    const getTimeSlotLabel = (slotValue) => {
      if (!slotValue) return '';
      return t.timeSlots[slotValue] || slotValue;
    };

    return {
      lang,
      setLang,
      t,
      fmt: interpolate,
      getCategoryText,
      getCategoryNameByCanonical,
      getServiceLabel,
      getAreaLabel,
      getTimeSlotLabel,
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return ctx;
}
