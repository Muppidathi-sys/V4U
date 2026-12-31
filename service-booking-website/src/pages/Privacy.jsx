import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function Privacy() {
  const { t, fmt } = useLanguage();
  const navigate = useNavigate();

  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  return (
    <>
      <SeoHead pageKey="privacy" breadcrumbName={t.footer.privacy} />
      <section className="page-hero">
        <div className="container">
          <div style={{ marginBottom: '18px' }}>
            <button
              type="button"
              onClick={handleBack}
              className="btn btn--secondary"
              style={{ padding: '9px 18px', fontSize: '0.88rem' }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {t.privacyPage.back}
            </button>
          </div>
          <span className="eyebrow">{t.privacyPage.eyebrow}</span>
          <h1>{t.privacyPage.title}</h1>
          <p>{t.privacyPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose-card">
            <h2>{t.privacyPage.s1Title}</h2>
            <p>{fmt(t.privacyPage.s1Intro, { brand: siteConfig.brandName })}</p>
            <ul>
              {t.privacyPage.s1Items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>{t.privacyPage.s2Title}</h2>
            <p>{t.privacyPage.s2Intro}</p>
            <ul>
              {t.privacyPage.s2Items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>{t.privacyPage.s3Title}</h2>
            <p>{t.privacyPage.s3Text}</p>

            <h2>{t.privacyPage.s4Title}</h2>
            <p>{t.privacyPage.s4Text}</p>

            <h2>{t.privacyPage.s5Title}</h2>
            <p>
              {t.privacyPage.s5Prefix}
              <Link
                to="/contact"
                style={{ color: 'var(--brand)', textDecoration: 'underline' }}
              >
                {t.privacyPage.s5Link}
              </Link>
              {t.privacyPage.s5Suffix}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: '32px',
                paddingTop: '24px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <button
                type="button"
                onClick={handleBack}
                className="btn btn--secondary"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                {t.privacyPage.back}
              </button>
              <Link to="/booking" className="btn btn--primary">
                {t.privacyPage.backToBooking}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
