import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import FormField from './FormField.jsx';
import { siteConfig } from '../data/siteConfig.js';
import {
  OTHER_SERVICE_OPTION,
  getCategoryById,
  getCategoryByName,
  serviceCategories,
} from '../data/services.js';
import {
  OTHER_AREA_OPTION,
  serviceAreas,
  timeSlots,
} from '../data/serviceAreas.js';
import { submitBooking } from '../services/bookingApi.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createInitialValues(preselectedCategoryId) {
  const matched = getCategoryById(preselectedCategoryId);
  return {
    customerName: '',
    mobileNumber: '',
    serviceCategory: matched ? matched.name : '',
    specificService: '',
    customService: '',
    area: '',
    customArea: '',
    address: '',
    problemDescription: '',
    preferredDate: '',
    preferredTime: '',
    whatsappConsent: false,
    // Hidden honeypot field for basic spam prevention (PRD Section 11.3)
    website: '',
  };
}

export default function BookingForm({ initialCategoryId = '' }) {
  const {
    lang,
    t,
    fmt,
    getCategoryText,
    getCategoryNameByCanonical,
    getServiceLabel,
    getAreaLabel,
    getTimeSlotLabel,
  } = useLanguage();

  const [values, setValues] = useState(() =>
    createInitialValues(initialCategoryId)
  );
  // Store error descriptors ({ key, params }) so validation messages switch languages live
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [submitErrorState, setSubmitErrorState] = useState(null); // { errorCode, message }
  const [submitErrorNotConfigured, setSubmitErrorNotConfigured] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const isSubmittingRef = useRef(false);

  const todayDate = useMemo(() => getTodayIsoDate(), []);

  // Sync preselected category when URL query changes while on idle form
  useEffect(() => {
    if (!initialCategoryId || status === 'success') return;
    const matched = getCategoryById(initialCategoryId);
    if (!matched) return;
    setValues((prev) => {
      if (prev.serviceCategory === matched.name) return prev;
      return {
        ...prev,
        serviceCategory: matched.name,
        specificService: '',
        customService: '',
      };
    });
    setErrors((prev) => ({
      ...prev,
      serviceCategory: undefined,
      specificService: undefined,
      customService: undefined,
    }));
  }, [initialCategoryId, status]);

  const selectedCategoryObj = useMemo(
    () => serviceCategories.find((c) => c.name === values.serviceCategory) || null,
    [values.serviceCategory]
  );

  const specificServiceOptions = useMemo(() => {
    if (!selectedCategoryObj) return [];
    return [...selectedCategoryObj.services, OTHER_SERVICE_OPTION];
  }, [selectedCategoryObj]);

  function resolveError(err) {
    if (!err) return undefined;
    if (typeof err === 'string') return err;
    const template = t.form.validation[err.key];
    return template ? fmt(template, err.params) : undefined;
  }

  function clearFieldError(name) {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setValues((prev) => {
      const updated = { ...prev, [name]: nextValue };

      // Dynamic service selection: clear specific service when category changes (PRD Section 6.2)
      if (name === 'serviceCategory' && value !== prev.serviceCategory) {
        updated.specificService = '';
        updated.customService = '';
      }

      if (name === 'specificService' && value !== OTHER_SERVICE_OPTION) {
        updated.customService = '';
      }

      if (name === 'area' && value !== OTHER_AREA_OPTION) {
        updated.customArea = '';
      }

      return updated;
    });

    clearFieldError(name);
    if (name === 'serviceCategory') {
      clearFieldError('specificService');
      clearFieldError('customService');
    }
    if (name === 'specificService') {
      clearFieldError('customService');
    }
    if (name === 'area') {
      clearFieldError('customArea');
    }
  }

  function validateForm() {
    const nextErrors = {};
    const { validation } = siteConfig;

    const trimmedName = values.customerName.trim();
    if (!trimmedName) {
      nextErrors.customerName = { key: 'nameRequired' };
    } else if (trimmedName.length > validation.maxNameLength) {
      nextErrors.customerName = {
        key: 'nameMax',
        params: { max: validation.maxNameLength },
      };
    }

    const cleanedMobile = values.mobileNumber.replace(/[\s\-()]/g, '');
    if (!cleanedMobile) {
      nextErrors.mobileNumber = { key: 'mobileRequired' };
    } else if (!validation.mobileRegex.test(cleanedMobile)) {
      nextErrors.mobileNumber = { key: 'mobileInvalid' };
    }

    if (!values.serviceCategory) {
      nextErrors.serviceCategory = { key: 'categoryRequired' };
    }

    if (!values.specificService) {
      nextErrors.specificService = { key: 'specificRequired' };
    } else if (values.specificService === OTHER_SERVICE_OPTION) {
      const trimmedCustom = values.customService.trim();
      if (!trimmedCustom) {
        nextErrors.customService = { key: 'customServiceRequired' };
      } else if (trimmedCustom.length > validation.maxCustomServiceLength) {
        nextErrors.customService = {
          key: 'customServiceMax',
          params: { max: validation.maxCustomServiceLength },
        };
      }
    }

    if (!values.area) {
      nextErrors.area = { key: 'areaRequired' };
    } else if (values.area === OTHER_AREA_OPTION) {
      const trimmedArea = values.customArea.trim();
      if (!trimmedArea) {
        nextErrors.customArea = { key: 'customAreaRequired' };
      } else if (trimmedArea.length > validation.maxAreaLength) {
        nextErrors.customArea = {
          key: 'customAreaMax',
          params: { max: validation.maxAreaLength },
        };
      }
    }

    const trimmedAddress = values.address.trim();
    if (!trimmedAddress) {
      nextErrors.address = { key: 'addressRequired' };
    } else if (trimmedAddress.length > validation.maxAddressLength) {
      nextErrors.address = {
        key: 'addressMax',
        params: { max: validation.maxAddressLength },
      };
    }

    const trimmedProblem = values.problemDescription.trim();
    if (!trimmedProblem) {
      nextErrors.problemDescription = { key: 'problemRequired' };
    } else if (trimmedProblem.length > validation.maxProblemLength) {
      nextErrors.problemDescription = {
        key: 'problemMax',
        params: { max: validation.maxProblemLength },
      };
    }

    if (values.preferredDate && values.preferredDate < todayDate) {
      nextErrors.preferredDate = { key: 'datePast' };
    }

    if (siteConfig.whatsappConsentRequired && !values.whatsappConsent) {
      nextErrors.whatsappConsent = { key: 'whatsappRequired' };
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent repeated submissions while a request is being processed (PRD Section 6.3)
    if (isSubmittingRef.current || status === 'submitting') {
      return;
    }

    setSubmitErrorState(null);
    setSubmitErrorNotConfigured(false);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(firstErrorField);
      if (element && typeof element.focus === 'function') {
        element.focus();
      }
      return;
    }

    const cleanedMobile = values.mobileNumber.replace(/[\s\-()]/g, '');
    const resolvedSpecificService =
      values.specificService === OTHER_SERVICE_OPTION
        ? `Other: ${values.customService.trim()}`
        : values.specificService;
    const resolvedArea =
      values.area === OTHER_AREA_OPTION ? values.customArea.trim() : values.area;

    const payload = {
      customerName: values.customerName.trim(),
      mobileNumber: cleanedMobile,
      serviceCategory: values.serviceCategory,
      specificService: resolvedSpecificService,
      area: resolvedArea,
      address: values.address.trim(),
      problemDescription: values.problemDescription.trim(),
      preferredDate: values.preferredDate || '',
      preferredTime: values.preferredTime || '',
      whatsappConsent: Boolean(values.whatsappConsent),
      preferredLanguage: lang === 'ta' ? 'ta' : 'en',
      website: values.website || '',
    };

    isSubmittingRef.current = true;
    setStatus('submitting');

    const result = await submitBooking(payload);

    isSubmittingRef.current = false;

    if (result.success) {
      setBookingResult({
        bookingId: result.bookingId,
        hasServerMessage: Boolean(result.hasServerMessage),
        message: result.message,
        summary: payload,
      });
      setStatus('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStatus('error');
      setSubmitErrorState({
        errorCode: result.errorCode,
        message: result.message,
      });
      setSubmitErrorNotConfigured(Boolean(result.notConfigured));
    }
  }

  function handleReset() {
    setValues(createInitialValues(''));
    setErrors({});
    setStatus('idle');
    setSubmitErrorState(null);
    setSubmitErrorNotConfigured(false);
    setBookingResult(null);
    setCopied(false);
  }

  async function handleCopyId() {
    if (!bookingResult?.bookingId) return;
    try {
      await navigator.clipboard.writeText(bookingResult.bookingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be restricted; ignore silently
    }
  }

  const submitError = submitErrorState
    ? (submitErrorState.errorCode && t.form.apiErrors[submitErrorState.errorCode]) ||
      submitErrorState.message
    : '';

  if (status === 'success' && bookingResult) {
    const { summary } = bookingResult;
    const summaryCategoryObj = getCategoryByName(summary.serviceCategory);
    const localizedSuccessMessage = bookingResult.hasServerMessage
      ? bookingResult.message
      : t.form.apiErrors.defaultSuccess;

    const localizedCategory = getCategoryNameByCanonical(
      summary.serviceCategory,
      serviceCategories
    );
    const localizedSpecificService = getServiceLabel(
      summaryCategoryObj?.id,
      summary.specificService
    );
    const localizedArea = getAreaLabel(summary.area);
    const localizedTime = summary.preferredTime
      ? getTimeSlotLabel(summary.preferredTime)
      : '';
    const labels = t.form.success.whatsappMessageLabels;
    const whatsappLines = [
      t.form.success.whatsappMessageHeader,
      `${labels.bookingId}: ${bookingResult.bookingId}`,
      `${labels.name}: ${summary.customerName}`,
      `${labels.mobile}: ${summary.mobileNumber}`,
      `${labels.category}: ${localizedCategory}`,
      `${labels.service}: ${localizedSpecificService}`,
      `${labels.area}: ${localizedArea}`,
      `${labels.address}: ${summary.address}`,
      `${labels.problem}: ${summary.problemDescription}`,
      `${labels.date}: ${summary.preferredDate || labels.notSpecified}`,
      `${labels.time}: ${localizedTime || labels.notSpecified}`,
      `${labels.updates}: ${summary.whatsappConsent ? labels.yes : labels.no}`,
    ];
    const whatsappConfirmHref = siteConfig.contact.whatsappNumber
      ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
          whatsappLines.join('\n')
        )}`
      : '';

    return (
      <div className="success-card" role="status" aria-live="polite">
        <div className="success-icon" aria-hidden="true">
          <CheckCircle2 size={32} />
        </div>
        <h2>{t.form.success.title}</h2>
        <p className="success-message">{localizedSuccessMessage}</p>

        <div className="booking-id-box">
          <span className="booking-id-label">{t.form.success.idLabel}</span>
          <div className="booking-id-row">
            <span className="booking-id-value">{bookingResult.bookingId}</span>
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopyId}
              aria-label={t.form.success.copyAria}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? t.form.success.copied : t.form.success.copy}
            </button>
          </div>
        </div>

        <div className="summary-list">
          <div className="summary-item">
            <span className="summary-key">{t.form.success.customer}</span>
            <span className="summary-val">{summary.customerName}</span>
          </div>
          <div className="summary-item">
            <span className="summary-key">{t.form.success.mobile}</span>
            <span className="summary-val">{summary.mobileNumber}</span>
          </div>
          <div className="summary-item">
            <span className="summary-key">{t.form.success.service}</span>
            <span className="summary-val">
              {getCategoryNameByCanonical(summary.serviceCategory, serviceCategories)}{' '}
              —{' '}
              {getServiceLabel(summaryCategoryObj?.id, summary.specificService)}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-key">{t.form.success.area}</span>
            <span className="summary-val">{getAreaLabel(summary.area)}</span>
          </div>
          {summary.preferredDate && (
            <div className="summary-item">
              <span className="summary-key">{t.form.success.date}</span>
              <span className="summary-val">{summary.preferredDate}</span>
            </div>
          )}
          {summary.preferredTime && (
            <div className="summary-item">
              <span className="summary-key">{t.form.success.time}</span>
              <span className="summary-val">
                {getTimeSlotLabel(summary.preferredTime)}
              </span>
            </div>
          )}
          <div className="summary-item">
            <span className="summary-key">{t.form.success.whatsapp}</span>
            <span className="summary-val">
              {summary.whatsappConsent
                ? t.form.success.whatsappYes
                : t.form.success.whatsappNo}
            </span>
          </div>
        </div>

        {whatsappConfirmHref && (
          <div className="whatsapp-confirm-box">
            <p className="whatsapp-confirm-text">
              {t.form.success.whatsappConfirmPrompt}
            </p>
            <a
              href={whatsappConfirmHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn--whatsapp btn--lg"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {t.form.success.whatsappConfirmCta}
            </a>
          </div>
        )}

        <div className="success-actions">
          <button type="button" className="btn btn--primary" onClick={handleReset}>
            {t.form.success.bookAnother}
          </button>
          <Link to="/" className="btn btn--secondary">
            {t.form.success.backHome}
          </Link>
        </div>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';
  const backendMissing = !siteConfig.bookingApiUrl;

  const customerNameError = resolveError(errors.customerName);
  const mobileNumberError = resolveError(errors.mobileNumber);
  const serviceCategoryError = resolveError(errors.serviceCategory);
  const specificServiceError = resolveError(errors.specificService);
  const customServiceError = resolveError(errors.customService);
  const problemDescriptionError = resolveError(errors.problemDescription);
  const areaError = resolveError(errors.area);
  const customAreaError = resolveError(errors.customArea);
  const addressError = resolveError(errors.address);
  const preferredDateError = resolveError(errors.preferredDate);
  const whatsappConsentError = resolveError(errors.whatsappConsent);

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {backendMissing && (
        <div className="alert alert--warning" role="note">
          <Info size={18} aria-hidden="true" />
          <div>
            <span className="alert-title">{t.form.backendWarningTitle}</span>
            <span>
              {t.form.backendWarningBodyPrefix}
              <code>VITE_APPS_SCRIPT_URL</code>
              {t.form.backendWarningBodySuffix}
            </span>
          </div>
        </div>
      )}

      {status === 'error' && submitError && (
        <div
          className={`alert ${
            submitErrorNotConfigured ? 'alert--warning' : 'alert--error'
          }`}
          role="alert"
        >
          <AlertTriangle size={18} aria-hidden="true" />
          <div>
            <span className="alert-title">
              {submitErrorNotConfigured
                ? t.form.errorNotConfiguredTitle
                : t.form.errorGenericTitle}
            </span>
            <span>{submitError}</span>
          </div>
        </div>
      )}

      {/* Hidden honeypot input for basic spam protection */}
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="website">{t.form.honeypotLabel}</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {/* Section 1: Customer Details */}
      <div className="form-section-block">
        <h2 className="form-section-title">{t.form.section1Title}</h2>
        <div className="form-grid-2">
          <FormField
            id="customerName"
            label={t.form.customerNameLabel}
            required
            error={customerNameError}
          >
            <input
              id="customerName"
              name="customerName"
              type="text"
              autoComplete="name"
              maxLength={siteConfig.validation.maxNameLength}
              placeholder={t.form.customerNamePlaceholder}
              value={values.customerName}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(customerNameError)}
              aria-describedby={
                customerNameError ? 'customerName-error' : undefined
              }
              className={`form-control${
                customerNameError ? ' form-control--error' : ''
              }`}
            />
          </FormField>

          <FormField
            id="mobileNumber"
            label={t.form.mobileLabel}
            required
            hint={t.form.mobileHint}
            error={mobileNumberError}
          >
            <input
              id="mobileNumber"
              name="mobileNumber"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              placeholder={t.form.mobilePlaceholder}
              value={values.mobileNumber}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(mobileNumberError)}
              aria-describedby={
                mobileNumberError ? 'mobileNumber-error' : 'mobileNumber-hint'
              }
              className={`form-control${
                mobileNumberError ? ' form-control--error' : ''
              }`}
            />
          </FormField>
        </div>
      </div>

      {/* Section 2: Service Selection */}
      <div className="form-section-block">
        <h2 className="form-section-title">{t.form.section2Title}</h2>
        <div className="form-grid-2">
          <FormField
            id="serviceCategory"
            label={t.form.categoryLabel}
            required
            error={serviceCategoryError}
          >
            <select
              id="serviceCategory"
              name="serviceCategory"
              value={values.serviceCategory}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(serviceCategoryError)}
              aria-describedby={
                serviceCategoryError ? 'serviceCategory-error' : undefined
              }
              className={`form-control${
                serviceCategoryError ? ' form-control--error' : ''
              }`}
            >
              <option value="">{t.form.categoryPlaceholder}</option>
              {serviceCategories.map((category) => (
                <option key={category.id} value={category.name}>
                  {getCategoryText(category).name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="specificService"
            label={t.form.specificLabel}
            required
            hint={
              !values.serviceCategory
                ? t.form.specificHintNoCategory
                : undefined
            }
            error={specificServiceError}
          >
            <select
              id="specificService"
              name="specificService"
              value={values.specificService}
              onChange={handleChange}
              disabled={!values.serviceCategory || isSubmitting}
              aria-invalid={Boolean(specificServiceError)}
              aria-describedby={
                specificServiceError
                  ? 'specificService-error'
                  : !values.serviceCategory
                  ? 'specificService-hint'
                  : undefined
              }
              className={`form-control${
                specificServiceError ? ' form-control--error' : ''
              }`}
            >
              <option value="">
                {values.serviceCategory
                  ? t.form.specificPlaceholder
                  : t.form.specificPlaceholderNoCategory}
              </option>
              {specificServiceOptions.map((option) => (
                <option key={option} value={option}>
                  {getServiceLabel(selectedCategoryObj?.id, option)}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {values.specificService === OTHER_SERVICE_OPTION && (
          <div style={{ marginTop: '18px' }}>
            <FormField
              id="customService"
              label={t.form.customServiceLabel}
              required
              error={customServiceError}
            >
              <input
                id="customService"
                name="customService"
                type="text"
                maxLength={siteConfig.validation.maxCustomServiceLength}
                placeholder={t.form.customServicePlaceholder}
                value={values.customService}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(customServiceError)}
                aria-describedby={
                  customServiceError ? 'customService-error' : undefined
                }
                className={`form-control${
                  customServiceError ? ' form-control--error' : ''
                }`}
              />
            </FormField>
          </div>
        )}

        <div style={{ marginTop: '18px' }}>
          <FormField
            id="problemDescription"
            label={t.form.problemLabel}
            required
            error={problemDescriptionError}
            rightLabel={
              <span className="char-counter">
                {values.problemDescription.length}/
                {siteConfig.validation.maxProblemLength}
              </span>
            }
          >
            <textarea
              id="problemDescription"
              name="problemDescription"
              maxLength={siteConfig.validation.maxProblemLength}
              placeholder={t.form.problemPlaceholder}
              value={values.problemDescription}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(problemDescriptionError)}
              aria-describedby={
                problemDescriptionError
                  ? 'problemDescription-error'
                  : undefined
              }
              className={`form-control${
                problemDescriptionError ? ' form-control--error' : ''
              }`}
            />
          </FormField>
        </div>
      </div>

      {/* Section 3: Location & Schedule */}
      <div className="form-section-block">
        <h2 className="form-section-title">{t.form.section3Title}</h2>

        <div className="form-grid-2">
          <FormField
            id="area"
            label={t.form.areaLabel}
            required
            error={areaError}
          >
            <select
              id="area"
              name="area"
              value={values.area}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(areaError)}
              aria-describedby={areaError ? 'area-error' : undefined}
              className={`form-control${
                areaError ? ' form-control--error' : ''
              }`}
            >
              <option value="">{t.form.areaPlaceholder}</option>
              {serviceAreas.map((areaName) => (
                <option key={areaName} value={areaName}>
                  {getAreaLabel(areaName)}
                </option>
              ))}
              <option value={OTHER_AREA_OPTION}>{t.otherAreaLabel}</option>
            </select>
          </FormField>

          {values.area === OTHER_AREA_OPTION && (
            <FormField
              id="customArea"
              label={t.form.customAreaLabel}
              required
              error={customAreaError}
            >
              <input
                id="customArea"
                name="customArea"
                type="text"
                maxLength={siteConfig.validation.maxAreaLength}
                placeholder={t.form.customAreaPlaceholder}
                value={values.customArea}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(customAreaError)}
                aria-describedby={
                  customAreaError ? 'customArea-error' : undefined
                }
                className={`form-control${
                  customAreaError ? ' form-control--error' : ''
                }`}
              />
            </FormField>
          )}
        </div>

        <div style={{ marginTop: '18px' }}>
          <FormField
            id="address"
            label={t.form.addressLabel}
            required
            error={addressError}
            rightLabel={
              <span className="char-counter">
                {values.address.length}/{siteConfig.validation.maxAddressLength}
              </span>
            }
          >
            <textarea
              id="address"
              name="address"
              maxLength={siteConfig.validation.maxAddressLength}
              placeholder={t.form.addressPlaceholder}
              value={values.address}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(addressError)}
              aria-describedby={addressError ? 'address-error' : undefined}
              className={`form-control${
                addressError ? ' form-control--error' : ''
              }`}
            />
          </FormField>
        </div>

        <div className="form-grid-2" style={{ marginTop: '18px' }}>
          <FormField
            id="preferredDate"
            label={t.form.dateLabel}
            optionalLabel
            error={preferredDateError}
          >
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              min={todayDate}
              value={values.preferredDate}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(preferredDateError)}
              aria-describedby={
                preferredDateError ? 'preferredDate-error' : undefined
              }
              className={`form-control${
                preferredDateError ? ' form-control--error' : ''
              }`}
            />
          </FormField>

          <FormField
            id="preferredTime"
            label={t.form.timeLabel}
            optionalLabel
          >
            <select
              id="preferredTime"
              name="preferredTime"
              value={values.preferredTime}
              onChange={handleChange}
              disabled={isSubmitting}
              className="form-control"
            >
              <option value="">{t.form.timeAnyOption}</option>
              {timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {getTimeSlotLabel(slot.value)}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </div>

      {/* Section 4: WhatsApp Consent */}
      <div className="form-section-block">
        <label htmlFor="whatsappConsent" className="checkbox-card">
          <input
            id="whatsappConsent"
            name="whatsappConsent"
            type="checkbox"
            checked={values.whatsappConsent}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          <span>
            <span className="checkbox-card-text">
              {t.form.whatsappConsentText}
            </span>
            <span className="checkbox-card-sub">
              {t.form.whatsappConsentSub}
            </span>
          </span>
        </label>
        {whatsappConsentError && (
          <p
            id="whatsappConsent-error"
            className="form-error"
            role="alert"
            style={{ marginTop: '8px' }}
          >
            {whatsappConsentError}
          </p>
        )}
      </div>

      {/* Submit */}
      <div style={{ marginTop: '28px' }}>
        <button
          type="submit"
          className="btn btn--primary btn--lg btn--full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="spin" aria-hidden="true" />
              {t.form.submitting}
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              {t.form.submit}
            </>
          )}
        </button>

        <p className="submit-note">
          {t.form.submitNotePrefix}{' '}
          <Link to="/privacy">{t.form.submitNoteLink}</Link>
          {t.form.submitNoteSuffix}
        </p>
      </div>
    </form>
  );
}
