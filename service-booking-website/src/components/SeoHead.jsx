import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig.js';
import { serviceCategories } from '../data/services.js';
import { serviceAreas } from '../data/serviceAreas.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function setMetaTag(selector, attr, key, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel, id, href) {
  let el = document.head.querySelector(`#${id}`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute('id', id);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id, data) {
  let el = document.head.querySelector(`#${id}`);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('id', id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export default function SeoHead({
  pageKey,
  noIndex = false,
  breadcrumbName = '',
  breadcrumbParent = null,
  faqItems = null,
  customSeo = null,
  serviceSchema = null,
}) {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const seoEntry = customSeo || t.seo[pageKey] || t.seo.home;
    const baseUrl = siteConfig.siteUrl || 'https://v4u-ambai.web.app';
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${baseUrl}${cleanPath}`;
    const ogImageUrl = `${baseUrl}/og-image.jpg`;

    document.title = seoEntry.title;
    setMetaTag('meta[name="description"]', 'name', 'description', seoEntry.description);
    if (seoEntry.keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', seoEntry.keywords);
    }
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, follow' : 'index, follow'
    );

    // Open Graph
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seoEntry.title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      seoEntry.description
    );
    setMetaTag(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'ta' ? 'ta_IN' : 'en_IN'
    );
    setMetaTag(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      lang === 'ta' ? 'en_IN' : 'ta_IN'
    );
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setLinkTag('canonical', 'canonical-link', noIndex ? '' : canonicalUrl);

    // Twitter
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seoEntry.title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      seoEntry.description
    );
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    // Enriched LocalBusiness JSON-LD with Ambai aliases, areas & service catalog
    const allAreas = ['Ambai', ...serviceAreas];
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: siteConfig.brandName,
      alternateName: ['V4U Ambai', 'V4U Ambasamudram'],
      slogan: 'We are here for you',
      description: t.seo.home.description,
      ...(canonicalUrl
        ? {
            url: `${baseUrl}/`,
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/icon-512.png`,
              width: 512,
              height: 512,
            },
            image: ogImageUrl,
          }
        : {}),
      ...(siteConfig.contact.phoneHref ? { telephone: siteConfig.contact.phoneHref } : {}),
      ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Main Road',
        addressLocality: 'Ambasamudram',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '09:00',
          closes: '21:00',
        },
      ],
      areaServed: allAreas.map((area) =>
        area === 'Ambasamudram'
          ? { '@type': 'City', name: area, alternateName: 'Ambai' }
          : { '@type': 'City', name: area }
      ),
      knowsAbout: [
        'Electrician in Ambai',
        'Plumber in Ambai',
        'AC Service in Ambai',
        'Two-Wheeler Repair in Ambai',
        'Four-Wheeler Service in Ambai',
        'Carpenter in Ambai',
        'Home Repair in Ambasamudram',
      ],
      availableLanguage: ['English', 'Tamil'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Home & Vehicle Repair Services in Ambai (Ambasamudram)',
        itemListElement: serviceCategories.map((cat) => ({
          '@type': 'OfferCatalog',
          name: `${cat.name} in Ambai`,
          itemListElement: cat.services.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service,
              serviceType: cat.name,
              areaServed: allAreas,
            },
          })),
        })),
      },
    };
    setJsonLd('v4u-local-business-ld', localBusinessSchema);

    // BreadcrumbList JSON-LD for inner pages
    if (!noIndex && cleanPath !== '/' && breadcrumbName && baseUrl) {
      const items = [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.nav.home,
          item: `${baseUrl}/`,
        },
      ];
      if (breadcrumbParent) {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: breadcrumbParent.name,
          item: `${baseUrl}${breadcrumbParent.path}`,
        });
        items.push({
          '@type': 'ListItem',
          position: 3,
          name: breadcrumbName,
          item: canonicalUrl,
        });
      } else {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: breadcrumbName,
          item: canonicalUrl,
        });
      }
      setJsonLd('v4u-breadcrumb-ld', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items,
      });
    } else {
      setJsonLd('v4u-breadcrumb-ld', null);
    }

    // Dedicated Service JSON-LD on /services/:slug pages
    if (serviceSchema) {
      setJsonLd('v4u-service-ld', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceSchema.name,
        serviceType: serviceSchema.serviceType,
        description: serviceSchema.description,
        url: canonicalUrl,
        provider: {
          '@type': 'LocalBusiness',
          name: siteConfig.brandName,
          telephone: siteConfig.contact.phoneHref,
          url: `${baseUrl}/`,
        },
        areaServed: ['Ambai', ...serviceAreas].map((area) => ({
          '@type': 'City',
          name: area,
        })),
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${baseUrl}/booking?category=${serviceSchema.categoryId}`,
        },
      });
    } else {
      setJsonLd('v4u-service-ld', null);
    }

    // FAQPage JSON-LD on Home & Service detail pages
    if (Array.isArray(faqItems) && faqItems.length > 0) {
      setJsonLd('v4u-faq-ld', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    } else {
      setJsonLd('v4u-faq-ld', null);
    }
  }, [
    lang,
    t,
    pageKey,
    pathname,
    noIndex,
    breadcrumbName,
    breadcrumbParent,
    faqItems,
    customSeo,
    serviceSchema,
  ]);

  return null;
}
