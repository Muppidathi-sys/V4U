import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceCard from '../components/ServiceCard.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { serviceCategories } from '../data/services.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Services() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead pageKey="services" breadcrumbName={t.nav.services} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.servicesPage.eyebrow}</span>
          <h1>{t.servicesPage.title}</h1>
          <p>{t.servicesPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid">
            {serviceCategories.map((category) => (
              <ServiceCard
                key={category.id}
                category={category}
                showAllServices
              />
            ))}
          </div>

          <div className="area-box area-box--cta">
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>
                {t.servicesPage.notListedTitle}
              </h2>
              <p style={{ color: 'var(--ink-secondary)' }}>
                {t.servicesPage.notListedDesc}
              </p>
            </div>
            <Link to="/booking" className="btn btn--primary btn--lg">
              {t.servicesPage.notListedCta}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
