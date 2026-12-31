import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  MapPin,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard.jsx';
import ServiceIcon from '../components/ServiceIcon.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { getCategoryById, serviceCategories } from '../data/services.js';
import { serviceAreas } from '../data/serviceAreas.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import heroTeamPhoto from '../assets/hero-team.jpg';

const WHY_ICONS = [ShieldCheck, UserCheck, PhoneCall, CheckCircle2];

export default function Home({ notFound = false }) {
  const { t, fmt, getCategoryText, getServiceLabel, getAreaLabel } = useLanguage();

  const leftCard = getCategoryById('plumbing') || serviceCategories[0];
  const centerCard = getCategoryById('ac-service') || serviceCategories[2];
  const rightCard = getCategoryById('electrical') || serviceCategories[1];

  const leftText = getCategoryText(leftCard);
  const centerText = getCategoryText(centerCard);
  const rightText = getCategoryText(rightCard);

  return (
    <>
      <SeoHead
        pageKey={notFound ? 'notFound' : 'home'}
        noIndex={notFound}
        faqItems={notFound ? null : t.home.faqs}
      />
      {/* Hero Section — Centered two-tone headline + staggered showcase */}
      <section className="hero">
        <div className="container">
          <div className="hero-centered">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              {t.home.heroBadge}
            </div>

            <h1 className="hero-title">
              {t.home.heroHeadlinePart1}{' '}
              <span className="hero-title-highlight">
                {t.home.heroHeadlineHighlight}
              </span>{' '}
              {t.home.heroHeadlinePart2}
            </h1>

            <p className="hero-description">{t.home.heroSubheadline}</p>

            <div className="hero-actions">
              <Link to="/booking" className="btn btn--primary btn--lg">
                <CalendarCheck size={19} aria-hidden="true" />
                {t.nav.bookCta}
              </Link>
              <Link to="/services" className="btn btn--secondary btn--lg">
                {t.home.exploreServices}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={16} aria-hidden="true" />
                {t.home.trustNoAccount}
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={16} aria-hidden="true" />
                {t.home.trustNoPayment}
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={16} aria-hidden="true" />
                {t.home.trustConfirmed}
              </span>
            </div>
          </div>

          {/* Signature 3-Card Staggered Showcase */}
          <div className="hero-showcase" aria-label={t.home.showcaseAria}>
            <Link
              to={`/booking?category=${leftCard.id}`}
              className="showcase-card"
            >
              <div className="showcase-card-icon">
                <ServiceIcon name={leftCard.icon} size={24} />
              </div>
              <h2 className="showcase-card-title">{leftText.name}</h2>
              <p className="showcase-card-desc">{leftText.description}</p>
              <span className="showcase-card-check">
                <BadgeCheck size={16} aria-hidden="true" />
                {getServiceLabel(leftCard.id, leftCard.services[0])}
              </span>
            </Link>

            <div className="showcase-featured-wrap">
              <img
                src={heroTeamPhoto}
                alt={t.home.showcaseTeamAlt}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="showcase-team-photo"
              />
              <Link
                to={`/booking?category=${centerCard.id}`}
                className="showcase-card showcase-card--featured"
              >
                <div className="showcase-card-icon">
                  <ServiceIcon name={centerCard.icon} size={24} />
                </div>
                <h2 className="showcase-card-title">{centerText.name}</h2>
                <p className="showcase-card-desc">{centerText.description}</p>
                <span className="showcase-card-check">
                  <BadgeCheck size={16} aria-hidden="true" />
                  {getServiceLabel(centerCard.id, centerCard.services[0])}
                </span>
              </Link>
            </div>

            <Link
              to={`/booking?category=${rightCard.id}`}
              className="showcase-card"
            >
              <div className="showcase-card-icon">
                <ServiceIcon name={rightCard.icon} size={24} />
              </div>
              <h2 className="showcase-card-title">{rightText.name}</h2>
              <p className="showcase-card-desc">{rightText.description}</p>
              <span className="showcase-card-check">
                <BadgeCheck size={16} aria-hidden="true" />
                {getServiceLabel(rightCard.id, rightCard.services[0])}
              </span>
            </Link>
          </div>

          {/* Quick pills for all 6 categories */}
          <div className="quick-pills-strip" aria-label={t.home.quickPanelAria}>
            {serviceCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/booking?category=${cat.id}`}
                className="quick-pill"
              >
                <span className="quick-pill-icon">
                  <ServiceIcon name={cat.icon} size={14} />
                </span>
                <span>{getCategoryText(cat).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">{t.home.servicesEyebrow}</span>
            <h2 className="section-title">{t.home.servicesTitle}</h2>
            <p className="section-subtitle">{t.home.servicesSubtitle}</p>
          </div>

          <div className="cards-grid">
            {serviceCategories.map((category) => (
              <ServiceCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section--peach">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">{t.home.howEyebrow}</span>
            <h2 className="section-title">{t.home.howTitle}</h2>
            <p className="section-subtitle">{t.home.howSubtitle}</p>
          </div>

          <div className="steps-grid">
            {t.home.howSteps.map((item) => (
              <div key={item.step} className="step-card">
                <span className="step-number">{item.step}</span>
                <h3 className="step-title">{item.title}</h3>
                <p className="step-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              {fmt(t.home.whyEyebrow, { brand: siteConfig.brandName })}
            </span>
            <h2 className="section-title">{t.home.whyTitle}</h2>
            <p className="section-subtitle">{t.home.whySubtitle}</p>
          </div>

          <div className="features-grid">
            {t.home.whyItems.map((feature, index) => {
              const Icon = WHY_ICONS[index] || CheckCircle2;
              return (
                <div key={feature.title} className="feature-card">
                  <div className="feature-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-desc">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section">
        <div className="container">
          <div className="area-box">
            <div>
              <span className="eyebrow">{t.home.areasEyebrow}</span>
              <h2 className="section-title">{t.home.areasTitle}</h2>
              <p className="section-subtitle">{t.home.areasSubtitle}</p>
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

      {/* FAQ Section (matches FAQPage structured data) */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">{t.home.faqEyebrow}</span>
            <h2 className="section-title">{t.home.faqTitle}</h2>
            <p className="section-subtitle">{t.home.faqSubtitle}</p>
          </div>

          <div className="faq-list">
            {t.home.faqs.map((faq, idx) => (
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

      {/* Final CTA Banner */}
      <section className="section section--compact">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>{t.home.ctaTitle}</h2>
              <p>{t.home.ctaDescription}</p>
            </div>
            <Link to="/booking" className="btn btn--inverse btn--lg">
              {t.nav.bookCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
