/**
 * V4U Service Booking Backend — Notifications (Email + WhatsApp Cloud API)
 *
 * Notifications always run AFTER the booking row is saved.
 * Any failure is logged safely and recorded in Columns O/P without affecting the booking.
 */

function sendCompanyNotification_(bookingId, submittedAt, data) {
  const recipient = getScriptProperty_('COMPANY_NOTIFICATION_EMAIL', '');
  if (!recipient) {
    return 'Not Configured';
  }

  try {
    const subject =
      'New Service Booking [' + bookingId + '] — ' + data.serviceCategory;
    const body = [
      'A new service booking request has been received.',
      '',
      'Booking ID: ' + bookingId,
      'Submitted At: ' + submittedAt,
      'Customer Name: ' + data.customerName,
      'Mobile Number: ' + data.mobileNumber,
      'Category: ' + data.serviceCategory,
      'Specific Service: ' + data.specificService,
      'Area / Town: ' + data.area,
      'Address: ' + data.address,
      'Problem Description: ' + data.problemDescription,
      'Preferred Date: ' + (data.preferredDate || 'Not specified'),
      'Preferred Time: ' + (data.preferredTime || 'Not specified'),
      'WhatsApp Consent: ' + (data.whatsappConsent ? 'Yes' : 'No'),
      'Customer Language: ' + (data.preferredLanguage === 'ta' ? 'Tamil' : 'English'),
    ].join('\n');

    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: body,
    });

    return 'Sent';
  } catch (err) {
    Logger.log('Company notification failed for ' + bookingId + ': ' + err.message);
    return 'Failed';
  }
}

function formatWhatsAppRecipient_(mobileNumber) {
  const countryCode = getScriptProperty_('WHATSAPP_DEFAULT_COUNTRY_CODE', '91');
  let digits = String(mobileNumber || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.charAt(0) === '0') {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    return countryCode + digits;
  }
  return digits;
}

/**
 * Meta Cloud API rejects template text parameters that are empty or contain
 * newlines, tabs, or more than 4 consecutive spaces.
 */
function sanitizeWhatsAppParam_(value, fallback, maxLen) {
  let cleaned = String(value == null ? '' : value)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();
  if (!cleaned) {
    cleaned = String(fallback || '-');
  }
  if (maxLen && cleaned.length > maxLen) {
    cleaned = cleaned.slice(0, maxLen - 3).trim() + '...';
  }
  return cleaned;
}

/**
 * Resolve template name & language code.
 * Uses the optional Tamil template when configured and customer booked in Tamil;
 * otherwise falls back cleanly to the default (English) template.
 */
function resolveWhatsAppTemplate_(preferredLanguage) {
  const defaultName = getScriptProperty_(
    'WHATSAPP_TEMPLATE_NAME',
    'service_booking_confirmation'
  );
  const defaultLang = getScriptProperty_('WHATSAPP_TEMPLATE_LANG', 'en');

  if (preferredLanguage === 'ta') {
    const taName = getScriptProperty_('WHATSAPP_TEMPLATE_NAME_TA', '');
    if (taName) {
      const taLang = getScriptProperty_('WHATSAPP_TEMPLATE_LANG_TA', 'ta');
      return { name: taName, lang: taLang };
    }
  }

  return { name: defaultName, lang: defaultLang };
}

/**
 * Extracts a safe Meta Graph API error summary without logging tokens or phones.
 */
function formatMetaErrorSummary_(responseText) {
  try {
    const parsed = JSON.parse(String(responseText || '{}'));
    if (parsed && parsed.error) {
      const err = parsed.error;
      const parts = [];
      if (err.code != null) parts.push('code=' + err.code);
      if (err.error_subcode != null) parts.push('subcode=' + err.error_subcode);
      if (err.type) parts.push('type=' + err.type);
      if (err.message) parts.push('msg=' + String(err.message).slice(0, 180));
      return parts.join(', ');
    }
  } catch (e) {
    // Non-JSON response
  }
  return 'unexpected error response';
}

/**
 * Sends the approved WhatsApp Business Platform template message:
 *   Template: service_booking_confirmation (9 body params — full form info)
 *   Params:   {{1}} Name, {{2}} Booking ID, {{3}} Mobile, {{4}} Service,
 *             {{5}} Area, {{6}} Address, {{7}} Problem,
 *             {{8}} Preferred Date, {{9}} Preferred Time
 *
 * Also works cleanly with Meta's pre-approved 0-parameter `hello_world`
 * template when WHATSAPP_TEMPLATE_NAME=hello_world (or WHATSAPP_TEMPLATE_NO_PARAMS=true).
 */
function sendWhatsAppConfirmation_(bookingId, data) {
  if (!data.whatsappConsent) {
    return 'Skipped - No Consent';
  }

  const phoneNumberId = getScriptProperty_('WHATSAPP_PHONE_NUMBER_ID', '');
  const accessToken = getScriptProperty_('WHATSAPP_ACCESS_TOKEN', '');
  if (!phoneNumberId || !accessToken) {
    return 'Not Configured';
  }

  const graphVersion = getScriptProperty_('WHATSAPP_GRAPH_VERSION', 'v21.0');
  const templateInfo = resolveWhatsAppTemplate_(data.preferredLanguage);
  const noParamsFlag =
    getScriptProperty_('WHATSAPP_TEMPLATE_NO_PARAMS', '').toLowerCase() === 'true';
  const sendBodyParams = !noParamsFlag && templateInfo.name !== 'hello_world';
  const recipient = formatWhatsAppRecipient_(data.mobileNumber);

  const url =
    'https://graph.facebook.com/' +
    encodeURIComponent(graphVersion) +
    '/' +
    encodeURIComponent(phoneNumberId) +
    '/messages';

  const templateObj = {
    name: templateInfo.name,
    language: { code: templateInfo.lang },
  };

  if (sendBodyParams) {
    const isTamil = templateInfo.lang.indexOf('ta') === 0;
    const tbdText = isTamil ? 'உறுதிப்படுத்தப்படும்' : 'To be confirmed';
    const serviceSummary = data.serviceCategory + ' - ' + data.specificService;
    templateObj.components = [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: sanitizeWhatsAppParam_(data.customerName, 'Customer', 80) },
          { type: 'text', text: sanitizeWhatsAppParam_(bookingId, '-', 40) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.mobileNumber, '-', 20) },
          { type: 'text', text: sanitizeWhatsAppParam_(serviceSummary, 'Service', 120) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.area, 'Ambai', 80) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.address, '-', 180) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.problemDescription, '-', 220) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.preferredDate, tbdText, 40) },
          { type: 'text', text: sanitizeWhatsAppParam_(data.preferredTime, tbdText, 40) },
        ],
      },
    ];
  }

  const payload = {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'template',
    template: templateObj,
  };

  try {
    const response = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      headers: {
        Authorization: 'Bearer ' + accessToken,
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    });

    const statusCode = response.getResponseCode();
    if (statusCode >= 200 && statusCode < 300) {
      try {
        const body = JSON.parse(response.getContentText() || '{}');
        const msgId =
          body && body.messages && body.messages[0] && body.messages[0].id
            ? body.messages[0].id
            : '';
        Logger.log(
          'WhatsApp sent for ' + bookingId + (msgId ? ' (' + msgId + ')' : '')
        );
      } catch (e) {
        Logger.log('WhatsApp sent for ' + bookingId);
      }
      return 'Sent';
    }

    const metaError = formatMetaErrorSummary_(response.getContentText());
    Logger.log(
      'WhatsApp API rejected booking ' +
        bookingId +
        ' with HTTP ' +
        statusCode +
        ' [' +
        metaError +
        ']'
    );
    return 'Failed';
  } catch (err) {
    Logger.log('WhatsApp request error for ' + bookingId + ': ' + err.message);
    return 'Failed';
  }
}

/**
 * Manual test helper inside Apps Script editor.
 * Set Script Property WHATSAPP_TEST_RECIPIENT (e.g. 918778288426) and click Run
 * to verify your WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, and template.
 */
function testWhatsAppMessage() {
  const testMobile = getScriptProperty_('WHATSAPP_TEST_RECIPIENT', '');
  if (!testMobile) {
    Logger.log(
      'Please add WHATSAPP_TEST_RECIPIENT (e.g. 918778288426) in Project Settings > Script Properties first.'
    );
    return 'Missing WHATSAPP_TEST_RECIPIENT';
  }

  const status = sendWhatsAppConfirmation_('SRV-TEST-001', {
    customerName: 'Test Customer',
    mobileNumber: testMobile,
    serviceCategory: 'Electrical',
    specificService: 'Fan installation',
    area: 'Ambasamudram',
    address: 'Main Road, Ambasamudram',
    problemDescription: 'Need ceiling fan installation in bedroom.',
    preferredDate: '2027-01-02',
    preferredTime: 'Morning',
    preferredLanguage: getScriptProperty_('WHATSAPP_TEST_LANG', 'en'),
    whatsappConsent: true,
  });

  Logger.log('testWhatsAppMessage result: ' + status);
  return status;
}

/**
 * Manual coordinator action: retry WhatsApp confirmations ONLY for rows marked
 * 'Pending Retry' (or 'Failed') where consent is 'Yes'.
 * Never runs in an automatic infinite loop (PRD Section 9.7).
 */
function retryPendingWhatsAppNotifications() {
  const sheet = getBookingsSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    Logger.log('No booking rows found.');
    return { retried: 0, sent: 0 };
  }

  const values = sheet
    .getRange(2, 1, lastRow - 1, CONFIG.HEADERS.length)
    .getValues();
  let retried = 0;
  let sent = 0;

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const rowNumber = i + 2;
    const bookingId = String(row[CONFIG.COLS.BOOKING_ID - 1] || '').trim();
    const consent = String(row[CONFIG.COLS.WHATSAPP_CONSENT - 1] || '').trim();
    const waStatus = String(
      row[CONFIG.COLS.WHATSAPP_NOTIFICATION - 1] || ''
    ).trim();

    if (
      !bookingId ||
      consent !== 'Yes' ||
      (waStatus !== 'Pending Retry' && waStatus !== 'Failed')
    ) {
      continue;
    }

    const data = {
      customerName: String(row[CONFIG.COLS.CUSTOMER_NAME - 1] || '').replace(/^'/, ''),
      mobileNumber: String(row[CONFIG.COLS.MOBILE_NUMBER - 1] || '').replace(/^'/, ''),
      serviceCategory: String(row[CONFIG.COLS.SERVICE_CATEGORY - 1] || '').replace(/^'/, ''),
      specificService: String(row[CONFIG.COLS.SPECIFIC_SERVICE - 1] || '').replace(/^'/, ''),
      area: String(row[CONFIG.COLS.AREA - 1] || '').replace(/^'/, ''),
      address: String(row[CONFIG.COLS.ADDRESS - 1] || '').replace(/^'/, ''),
      problemDescription: String(row[CONFIG.COLS.PROBLEM - 1] || '').replace(/^'/, ''),
      preferredDate: String(row[CONFIG.COLS.PREFERRED_DATE - 1] || ''),
      preferredTime: String(row[CONFIG.COLS.PREFERRED_TIME - 1] || ''),
      preferredLanguage: 'en',
      whatsappConsent: true,
    };

    retried++;
    const nextStatus = sendWhatsAppConfirmation_(bookingId, data);
    if (nextStatus === 'Sent') {
      sent++;
    }
    sheet
      .getRange(rowNumber, CONFIG.COLS.WHATSAPP_NOTIFICATION)
      .setValue(nextStatus);
  }

  Logger.log(
    'WhatsApp manual retry finished. Retried: ' + retried + ', Sent: ' + sent
  );
  return { retried: retried, sent: sent };
}
