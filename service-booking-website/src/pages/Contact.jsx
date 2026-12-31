import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig.js';
import { serviceAreas } from '../data/serviceAreas.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function Contact() {
  const {
    phoneDisplay,
    phoneHref,
    whatsappNumber,
    email,
    address,
    businessHours,
  } = siteConfig.contact;
  const { lang, t, fmt, getAreaLabel } = useLanguage();

  const hasAnyUnconfirmed =
    !phoneDisplay || !whatsappNumber || !address || !businessHours;

  return (
    <>
      <SeoHead pageKey="contact" breadcrumbName={t.nav.contact} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.contactPage.eyebrow}</span>
          <h1>{fmt(t.contactPage.title, { brand: siteConfig.brandName })}</h1>
          <p>{t.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {hasAnyUnconfirmed && (
            <div className="alert alert--info" role="note">
              <Info size={18} aria-hidden="true" />
              <div>
                <span className="alert-title">
                  {t.contactPage.pendingAlertTitle}
                </span>
                <span>
                  {t.contactPage.pendingAlertPrefix}{' '}
                  <code>src/data/siteConfig.js</code>{' '}
                  {t.contactPage.pendingAlertSuffix}
                </span>
              </div>
            </div>
          )}

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <Phone size={21} />
              </div>
              <h2>{t.contactPage.phoneTitle}</h2>
              {phoneDisplay && phoneHref ? (
                <a href={`tel:${phoneHref}`} className="contact-value">
                  {phoneDisplay}
                </a>
              ) : (
                <span className="contact-pending">
                  {t.contactPage.phonePending}
                </span>
              )}
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t.contactPage.phoneDesc}
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <MessageCircle size={21} />
              </div>
              <h2>{t.contactPage.whatsappTitle}</h2>
              {whatsappNumber ? (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary"
                  style={{ width: 'fit-content' }}
                >
                  {t.contactPage.whatsappCta}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="contact-pending">
                  {t.contactPage.whatsappPending}
                </span>
              )}
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t.contactPage.whatsappDesc}
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <Clock size={21} />
              </div>
              <h2>{t.contactPage.hoursTitle}</h2>
              {businessHours ? (
                <span className="contact-value">
                  {lang === 'ta' ? t.contactPage.businessHoursValue : businessHours}
                </span>
              ) : (
                <span className="contact-pending">
                  {t.contactPage.hoursPending}
                </span>
              )}
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t.contactPage.hoursDesc}
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <Mail size={21} />
              </div>
              <h2>{t.contactPage.emailTitle}</h2>
              {email ? (
                <a href={`mailto:${email}`} className="contact-value">
                  {email}
                </a>
              ) : (
                <span className="contact-pending">
                  {t.contactPage.emailPending}
                </span>
              )}
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t.contactPage.emailDesc}
              </p>
            </div>
          </div>

          <div className="area-box" style={{ marginTop: '28px' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                {t.contactPage.addressTitle}
              </h2>
              {address ? (
                <p style={{ color: 'var(--ink-primary)', fontWeight: 500, marginBottom: '12px' }}>
                  {lang === 'ta' ? t.contactPage.addressValue : address}
                </p>
              ) : (
                <p className="contact-pending" style={{ marginBottom: '12px' }}>
                  {t.contactPage.addressPending}
                </p>
              )}
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                {t.contactPage.areasNotePrefix}{' '}
                <code>src/data/serviceAreas.js</code>
                {t.contactPage.areasNoteSuffix}
              </p>
            </div>

            <div className="area-pills">
              {serviceAreas.map((area) => (
                <span key={area} className="area-pill">
                  <MapPin size={15} aria-hidden="true" />
                  {getAreaLabel(area)}
                </span>
              ))}
            </div>
          </div>

          <div className="cta-banner" style={{ marginTop: '36px' }}>
            <div>
              <h2>{t.contactPage.ctaTitle}</h2>
              <p>{t.contactPage.ctaDesc}</p>
            </div>
            <Link to="/booking" className="btn btn--inverse btn--lg">
              {t.contactPage.ctaButton}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
