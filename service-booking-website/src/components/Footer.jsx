import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig.js';
import { serviceCategories } from '../data/services.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  const { phoneDisplay, phoneHref, email, businessHours } = siteConfig.contact;
  const { lang, t, fmt, getCategoryText } = useLanguage();
  const displayHours = businessHours
    ? lang === 'ta'
      ? t.contactPage.businessHoursValue
      : businessHours
    : t.footer.toBeConfirmed;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="brand-mark" aria-hidden="true">
                {siteConfig.brandName}
              </span>
              <span className="footer-brand-name">{siteConfig.brandName}</span>
            </div>
            <p className="footer-desc">{t.footer.description}</p>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.navigationHeading}</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">{t.footer.home}</Link>
              </li>
              <li>
                <Link to="/services">{t.footer.services}</Link>
              </li>
              <li>
                <Link to="/booking">{t.footer.booking}</Link>
              </li>
              <li>
                <Link to="/contact">{t.footer.contact}</Link>
              </li>
              <li>
                <Link to="/privacy">{t.footer.privacy}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.servicesHeading}</h3>
            <ul className="footer-links">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/booking?category=${cat.id}`}>
                    {getCategoryText(cat).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.contactHeading}</h3>
            <ul className="footer-links">
              <li>
                {phoneDisplay && phoneHref ? (
                  <a href={`tel:${phoneHref}`}>{phoneDisplay}</a>
                ) : (
                  <span>{t.footer.phonePending}</span>
                )}
              </li>
              <li>
                {email ? (
                  <a href={`mailto:${email}`}>{email}</a>
                ) : (
                  <span>{t.footer.emailPending}</span>
                )}
              </li>
              <li>
                <span>{fmt(t.footer.hoursLabel, { hours: displayHours })}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {fmt(t.footer.copyright, { year, brand: siteConfig.brandName })}
          </span>
          <span>
            <Link to="/privacy" style={{ textDecoration: 'underline' }}>
              {t.footer.privacy}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
