import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import ServiceIcon from '../components/ServiceIcon.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { getCategoryBySlug, serviceCategories } from '../data/services.js';
import { serviceDetailSeo } from '../data/serviceSeo.js';
import { serviceAreas } from '../data/serviceAreas.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Home from './Home.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { lang, t, getCategoryText, getServiceLabel, getAreaLabel } = useLanguage();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <Home notFound />;
  }

  const seoData = serviceDetailSeo[category.id]?.[lang] || serviceDetailSeo[category.id]?.en;
  const catText = getCategoryText(category);
  const related = serviceCategories.filter((c) => c.id !== category.id);
  const isTamil = lang === 'ta';

  return (
    <>
      <SeoHead
        pageKey="services"
        customSeo={{
          title: seoData.title,
          description: seoData.description,
          keywords: seoData.keywords,
        }}
        breadcrumbName={catText.name}
        breadcrumbParent={{ name: t.nav.services, path: '/services' }}
        faqItems={seoData.faqs}
        serviceSchema={{
          name: seoData.h1,
          serviceType: category.name,
          description: seoData.description,
          categoryId: category.id,
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div style={{ marginBottom: '16px' }}>
            <Link
              to="/services"
              className="btn btn--secondary"
              style={{ padding: '8px 16px', fontSize: '0.86rem' }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {isTamil ? 'அனைத்து சேவைகள்' : 'All Services'}
            </Link>
          </div>
          <span className="eyebrow">{seoData.eyebrow}</span>
          <h1>{seoData.h1}</h1>
          <p>{seoData.intro}</p>

          <div
            className="hero-actions"
            style={{ justifyContent: 'flex-start', marginTop: '24px', marginBottom: 0 }}
          >
            <Link
              to={`/booking?category=${category.id}`}
              className="btn btn--primary btn--lg"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              {isTamil ? `${catText.name} முன்பதிவு` : `Book ${catText.shortName} Service`}
            </Link>
            {siteConfig.contact.phoneHref && (
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="btn btn--secondary btn--lg"
              >
                <Phone size={17} aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{seoData.servicesHeading}</h2>
            <p className="section-subtitle">
              {isTamil
                ? 'உங்கள் பிரச்சினையைத் தேர்ந்தெடுத்து ஒரு நிமிடத்தில் ஆன்லைனில் முன்பதிவு செய்யுங்கள்.'
                : 'Select the specific service you need to open our booking form with this category preselected.'}
            </p>
          </div>

          <div className="features-grid">
            {category.services.map((service) => (
              <Link
                key={service}
                to={`/booking?category=${category.id}`}
                className="feature-card"
                style={{ alignItems: 'center', justifyContent: 'space-between' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="feature-icon" aria-hidden="true">
                    <BadgeCheck size={20} />
                  </div>
                  <h3 className="feature-title" style={{ margin: 0 }}>
                    {getServiceLabel(category.id, service)}
                  </h3>
                </div>
                <ArrowRight size={17} style={{ color: 'var(--brand)', flexShrink: 0 }} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="area-box">
            <div>
              <span className="eyebrow">
                {isTamil ? 'ஏன் V4U அம்பை?' : 'Why book with V4U Ambai?'}
              </span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)' }}>
                {isTamil
                  ? 'அம்பை & சுற்றுவட்டாரப் பகுதிகளில் நம்பகமான சேவை'
                  : 'Serving Ambai (Ambasamudram) & nearby towns'}
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 0',
                  display: 'grid',
                  gap: '10px',
                }}
              >
                {seoData.whyPoints.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: 'var(--ink-secondary)',
                      fontSize: '0.95rem',
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      style={{ color: 'var(--brand)', flexShrink: 0, marginTop: '3px' }}
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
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
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">{t.home.faqEyebrow}</span>
            <h2 className="section-title">{t.home.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {seoData.faqs.map((faq, idx) => (
              <details key={faq.question} className="faq-item" open={idx === 0}>
                <summary className="faq-question">
                  <span>{faq.question}</span>
                  <ChevronDown size={19} className="faq-chevron" aria-hidden="true" />
                </summary>
                <p className="faq-answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">
              {isTamil ? 'மற்ற சேவைகள்' : 'More services in Ambai'}
            </span>
            <h2 className="section-title">
              {isTamil ? 'பிற வீடு & வாகனச் சேவைகள்' : 'Explore other repair services'}
            </h2>
          </div>

          <div className="quick-pills-strip" style={{ marginTop: 0 }}>
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="quick-pill"
              >
                <span className="quick-pill-icon">
                  <ServiceIcon name={item.icon} size={14} />
                </span>
                <span>{getCategoryText(item).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
