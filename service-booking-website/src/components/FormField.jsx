import { AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function FormField({
  id,
  label,
  required = false,
  optionalLabel = false,
  hint,
  error,
  rightLabel,
  children,
}) {
  const { t } = useLanguage();

  return (
    <div className="form-field">
      <div className="form-label-row">
        <label htmlFor={id} className="form-label">
          {label}
          {required && (
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optionalLabel && <span className="optional-tag">{t.form.optional}</span>}
        {rightLabel}
      </div>

      {children}

      {hint && !error && (
        <p id={`${id}-hint`} className="form-hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={`${id}-error`} className="form-error" role="alert">
          <AlertCircle size={15} aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
