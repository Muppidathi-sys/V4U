import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.js';

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`lang-switcher${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={t.nav.languageGroupAria}
    >
      <Globe size={15} className="lang-switcher-icon" aria-hidden="true" />
      {SUPPORTED_LANGUAGES.map((option) => {
        const isActive = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            className={`lang-btn${isActive ? ' lang-btn--active' : ''}`}
            onClick={() => setLang(option.code)}
            aria-pressed={isActive}
            aria-label={option.ariaLabel}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
