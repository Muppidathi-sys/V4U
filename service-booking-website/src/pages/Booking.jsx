import { useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import BookingForm from '../components/BookingForm.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const { t, fmt } = useLanguage();

  return (
    <>
      <SeoHead pageKey="booking" breadcrumbName={t.nav.booking} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.bookingPage.eyebrow}</span>
          <h1>{t.bookingPage.title}</h1>
          <p>{t.bookingPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container booking-layout">
          <BookingForm initialCategoryId={categoryParam} />

          <aside aria-label={t.bookingPage.sidebarAria}>
            <div className="sidebar-card">
              <h3>{t.bookingPage.nextTitle}</h3>
              <ol className="timeline-list">
                {t.bookingPage.nextSteps.map((stepText, idx) => (
                  <li key={idx} className="timeline-item">
                    <span className="timeline-dot">{idx + 1}</span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="sidebar-card">
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                <ShieldCheck size={20} style={{ color: 'var(--brand)' }} aria-hidden="true" />
                <h3 style={{ margin: 0 }}>{t.bookingPage.privacyTitle}</h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t.bookingPage.privacyText}
              </p>
            </div>

            {siteConfig.contact.phoneDisplay && siteConfig.contact.phoneHref && (
              <div className="sidebar-card">
                <h3>{t.bookingPage.helpTitle}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '10px' }}>
                  {t.bookingPage.helpText}
                </p>
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="btn btn--secondary btn--full"
                >
                  {fmt(t.bookingPage.callCta, { phone: siteConfig.contact.phoneDisplay })}
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
