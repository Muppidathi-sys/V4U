/**
 * V4U Service Booking Backend — Request Validation & Sanitization
 *
 * Never rely only on frontend validation (PRD Section 11.2).
 */

/**
 * Strip control characters and neutralize spreadsheet formula injection
 * when writing user-supplied text into Google Sheets.
 */
function sanitizeText_(value, maxLength) {
  let str = String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

  if (maxLength && str.length > maxLength) {
    str = str.slice(0, maxLength);
  }

  return str;
}

/**
 * Prefix formula-triggering characters with a leading apostrophe so Google Sheets
 * stores untrusted values strictly as literal text.
 */
function escapeForSheet_(value) {
  const str = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

/**
 * Validate and normalize an incoming booking payload.
 * Returns { valid: true, data } or { valid: false, message }.
 */
function validateBookingPayload_(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      valid: false,
      message: 'Invalid booking request payload.',
    };
  }

  // Basic honeypot check (PRD Section 11.3)
  if (raw.website && String(raw.website).trim() !== '') {
    return {
      valid: false,
      message: 'We could not process your request.',
      isSpam: true,
    };
  }

  const limits = CONFIG.LIMITS;

  const customerName = sanitizeText_(raw.customerName, limits.MAX_NAME_LENGTH + 1);
  if (!customerName) {
    return { valid: false, message: 'Customer name is required.' };
  }
  if (customerName.length > limits.MAX_NAME_LENGTH) {
    return { valid: false, message: 'Customer name is too long.' };
  }

  const mobileNumber = String(raw.mobileNumber || '').replace(/[\s\-()]/g, '');
  if (!limits.MOBILE_REGEX.test(mobileNumber)) {
    return {
      valid: false,
      message: 'Please provide a valid 10-digit mobile number.',
    };
  }

  const serviceCategory = sanitizeText_(raw.serviceCategory, 60);
  const allowedSpecifics = CONFIG.ALLOWED_SERVICES[serviceCategory];
  if (!allowedSpecifics) {
    return {
      valid: false,
      message: 'Selected service category is not supported.',
    };
  }

  const specificService = sanitizeText_(
    raw.specificService,
    limits.MAX_SPECIFIC_SERVICE_LENGTH + 1
  );
  if (!specificService) {
    return { valid: false, message: 'Specific service is required.' };
  }
  if (specificService.length > limits.MAX_SPECIFIC_SERVICE_LENGTH) {
    return { valid: false, message: 'Specific service description is too long.' };
  }

  const isListedService = allowedSpecifics.indexOf(specificService) !== -1;
  const isCustomOtherService =
    specificService === 'Other' ||
    (specificService.indexOf('Other: ') === 0 &&
      specificService.slice(7).trim().length > 0);
  if (!isListedService && !isCustomOtherService) {
    return {
      valid: false,
      message: 'Selected specific service is not valid for this category.',
    };
  }

  const area = sanitizeText_(raw.area, limits.MAX_AREA_LENGTH + 1);
  if (!area) {
    return { valid: false, message: 'Area or town is required.' };
  }
  if (area.length > limits.MAX_AREA_LENGTH) {
    return { valid: false, message: 'Area or town is too long.' };
  }

  const address = sanitizeText_(raw.address, limits.MAX_ADDRESS_LENGTH + 1);
  if (!address) {
    return { valid: false, message: 'Complete service address is required.' };
  }
  if (address.length > limits.MAX_ADDRESS_LENGTH) {
    return { valid: false, message: 'Service address is too long.' };
  }

  const problemDescription = sanitizeText_(
    raw.problemDescription,
    limits.MAX_PROBLEM_LENGTH + 1
  );
  if (!problemDescription) {
    return { valid: false, message: 'Problem description is required.' };
  }
  if (problemDescription.length > limits.MAX_PROBLEM_LENGTH) {
    return { valid: false, message: 'Problem description is too long.' };
  }

  const preferredDate = sanitizeText_(raw.preferredDate, 10);
  if (preferredDate) {
    if (!limits.DATE_REGEX.test(preferredDate)) {
      return { valid: false, message: 'Preferred date format is invalid.' };
    }
    const todayStr = Utilities.formatDate(
      new Date(),
      CONFIG.TIMEZONE,
      'yyyy-MM-dd'
    );
    if (preferredDate < todayStr) {
      return { valid: false, message: 'Preferred date cannot be in the past.' };
    }
  }

  const preferredTime = sanitizeText_(raw.preferredTime, 30);
  if (CONFIG.ALLOWED_TIME_SLOTS.indexOf(preferredTime) === -1) {
    return { valid: false, message: 'Preferred time slot is invalid.' };
  }

  const whatsappConsent = raw.whatsappConsent === true;
  const preferredLanguage = raw.preferredLanguage === 'ta' ? 'ta' : 'en';

  return {
    valid: true,
    data: {
      customerName: customerName,
      mobileNumber: mobileNumber,
      serviceCategory: serviceCategory,
      specificService: specificService,
      area: area,
      address: address,
      problemDescription: problemDescription,
      preferredDate: preferredDate,
      preferredTime: preferredTime,
      whatsappConsent: whatsappConsent,
      preferredLanguage: preferredLanguage,
    },
  };
}

/**
 * Lightweight per-mobile rate limit using Apps Script CacheService (PRD Section 11.3).
 * Rejects repeated bursts exceeding MAX_REQUESTS_PER_MOBILE within RATE_LIMIT_WINDOW_SECONDS.
 * Never logs the raw mobile number.
 */
function checkRateLimit_(mobileNumber) {
  try {
    const cache = CacheService.getScriptCache();
    if (!cache) {
      return { allowed: true };
    }

    const hashBytes = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      String(mobileNumber)
    );
    const hashHex = hashBytes
      .map(function (b) {
        const v = (b < 0 ? b + 256 : b).toString(16);
        return v.length === 1 ? '0' + v : v;
      })
      .join('')
      .slice(0, 16);

    const key = 'rl_' + hashHex;
    const current = Number(cache.get(key) || 0);
    if (current >= CONFIG.LIMITS.MAX_REQUESTS_PER_MOBILE) {
      return {
        allowed: false,
        message:
          'Too many booking requests received for this number recently. Please wait a few minutes before trying again.',
      };
    }

    cache.put(
      key,
      String(current + 1),
      CONFIG.LIMITS.RATE_LIMIT_WINDOW_SECONDS
    );
    return { allowed: true };
  } catch (err) {
    // Do not block legitimate bookings if CacheService is temporarily unavailable
    Logger.log('Rate limit check skipped: ' + err.message);
    return { allowed: true };
  }
}
