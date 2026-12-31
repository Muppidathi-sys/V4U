import { siteConfig } from '../data/siteConfig.js';

/**
 * Submit a validated booking payload to the Google Apps Script Web App.
 *
 * Uses Content-Type: text/plain;charset=utf-8 so the browser skips a CORS
 * OPTIONS preflight (which Google Apps Script Web Apps do not answer cleanly).
 * The backend parses the raw JSON body inside doPost(e).
 */
export async function submitBooking(payload) {
  const endpoint = siteConfig.bookingApiUrl;

  if (!endpoint) {
    return {
      success: false,
      notConfigured: true,
      errorCode: 'notConfigured',
      message:
        'The booking backend endpoint is not configured yet. Please add VITE_APPS_SCRIPT_URL to your environment after deploying Google Apps Script (Phase 2).',
    };
  }

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      success: false,
      errorCode: 'network',
      message:
        'We could not reach the booking server. Please check your internet connection and try again.',
    };
  }

  if (!response.ok) {
    return {
      success: false,
      errorCode: 'http',
      message: 'We could not submit your request. Please try again.',
    };
  }

  let data;
  try {
    data = await response.json();
  } catch {
    return {
      success: false,
      errorCode: 'invalidJson',
      message:
        'Received an unexpected response from the server. Please try again shortly.',
    };
  }

  if (!data || data.success !== true || !data.bookingId) {
    return {
      success: false,
      errorCode: data && typeof data.message === 'string' && data.message ? undefined : 'http',
      message:
        (data && typeof data.message === 'string' && data.message) ||
        'We could not submit your request. Please try again.',
    };
  }

  return {
    success: true,
    bookingId: String(data.bookingId),
    hasServerMessage: Boolean(data.message),
    message:
      data.message ||
      'Your service request has been received successfully. Our team will contact you shortly to confirm the details.',
  };
}
