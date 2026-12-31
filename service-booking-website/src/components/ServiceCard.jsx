import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import ServiceIcon from './ServiceIcon.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function ServiceCard({
  category,
  showAllServices = false,
  featured = false,
}) {
  const { t, fmt, getCategoryText, getServiceLabel } = useLanguage();
  const catText = getCategoryText(category);
  const visibleServices = showAllServices
    ? category.services
    : category.services.slice(0, 3);
  const extraCount = category.services.length - visibleServices.length;

  return (
    <article
      className={`service-card${featured ? ' service-card--featured' : ''}`}
    >
      <div className="service-card-top">
        <div className="service-icon-box">
          <ServiceIcon name={category.icon} size={24} />
        </div>
        <span className="service-count-badge">
          {fmt(t.serviceCard.servicesCount, { count: category.services.length })}
        </span>
      </div>

      <h3 className="service-card-title">
        <Link to={`/services/${category.slug}`}>{catText.name}</Link>
      </h3>
      <p className="service-card-desc">{catText.description}</p>

      <ul
        className="service-feature-list"
        aria-label={fmt(t.serviceCard.exampleAria, { category: catText.name })}
      >
        {visibleServices.map((service) => (
          <li key={service} className="service-feature-item">
            <BadgeCheck size={16} className="service-feature-check" aria-hidden="true" />
            <span>{getServiceLabel(category.id, service)}</span>
          </li>
        ))}
        {extraCount > 0 && (
          <li className="service-feature-more">
            {fmt(t.serviceCard.moreCount, { count: extraCount })}
          </li>
        )}
      </ul>

      <div className="service-card-footer">
        <Link
          to={`/booking?category=${category.id}`}
          className={`btn ${featured ? 'btn--inverse' : 'btn--secondary'} btn--full`}
        >
          {fmt(t.serviceCard.bookCta, { category: catText.shortName })}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
