import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { t, fmt } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services },
    { to: '/booking', label: t.nav.booking },
    { to: '/contact', label: t.nav.contact },
  ];

  // Close mobile drawer when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          to="/"
          className="brand-link"
          aria-label={fmt(t.brand.homeAriaLabel, { brand: siteConfig.brandName })}
        >
          <span className="brand-mark" aria-hidden="true">
            {siteConfig.brandName}
          </span>
          <span className="brand-text">
            <span className="brand-name">{siteConfig.brandName}</span>
            <span className="brand-tag">{t.brand.tagline}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={t.nav.mainAria}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          <Link to="/booking" className="btn btn--primary">
            <CalendarCheck size={17} aria-hidden="true" />
            {t.nav.bookCta}
          </Link>
        </div>

        <div className="header-controls-mobile">
          <LanguageSwitcher />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-drawer"
          aria-label={t.nav.mobileAria}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `mobile-nav-link${isActive ? ' mobile-nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/booking" className="btn btn--primary btn--full mobile-drawer-cta">
            <CalendarCheck size={18} aria-hidden="true" />
            {t.nav.bookCta}
          </Link>
        </nav>
      )}
    </header>
  );
}
