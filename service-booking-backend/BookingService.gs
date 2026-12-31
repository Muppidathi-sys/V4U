/**
 * V4U Service Booking Backend — Google Sheets Storage & ID Generation
 */

function getBookingsSheet_() {
  const spreadsheetId = getScriptProperty_('SPREADSHEET_ID', '');
  const spreadsheet = spreadsheetId
    ? SpreadsheetApp.openById(spreadsheetId)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('Bookings spreadsheet is not accessible.');
  }

  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    sheet.appendRow(CONFIG.HEADERS);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONFIG.HEADERS);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Generates a collision-free booking ID such as SRV-20261231-001.
 * Must always be invoked while holding the ScriptLock.
 */
function generateNextBookingId_(sheet, now) {
  const datePart = Utilities.formatDate(now, CONFIG.TIMEZONE, 'yyyyMMdd');
  const prefix = CONFIG.BOOKING_ID_PREFIX + '-' + datePart + '-';
  const props = PropertiesService.getScriptProperties();
  const counterKey = 'BOOKING_SEQ_' + datePart;

  let lastSeq = Number(props.getProperty(counterKey) || 0);

  // Also check existing sheet rows for safety if property was reset
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2 && lastSeq === 0) {
    const idValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < idValues.length; i++) {
      const existingId = String(idValues[i][0] || '');
      if (existingId.indexOf(prefix) === 0) {
        const num = Number(existingId.slice(prefix.length));
        if (!isNaN(num) && num > lastSeq) {
          lastSeq = num;
        }
      }
    }
  }

  const nextSeq = lastSeq + 1;
  props.setProperty(counterKey, String(nextSeq));

  const seqPadded = String(nextSeq).padStart(3, '0');
  return prefix + seqPadded;
}

/**
 * Atomically generates a booking ID and appends the booking row inside a lock.
 * Returns { bookingId, submittedAt, rowNumber }.
 */
function saveBookingRow_(data) {
  const lock = LockService.getScriptLock();
  const acquired = lock.tryLock(15000);
  if (!acquired) {
    throw new Error('Server is busy. Please try again in a moment.');
  }

  try {
    const sheet = getBookingsSheet_();
    const now = new Date();
    const bookingId = generateNextBookingId_(sheet, now);
    const submittedAt = Utilities.formatDate(
      now,
      CONFIG.TIMEZONE,
      'yyyy-MM-dd HH:mm:ss'
    );

    const row = [
      bookingId,
      submittedAt,
      escapeForSheet_(data.customerName),
      "'" + data.mobileNumber, // Keep phone number strictly as text
      escapeForSheet_(data.serviceCategory),
      escapeForSheet_(data.specificService),
      escapeForSheet_(data.area),
      escapeForSheet_(data.address),
      escapeForSheet_(data.problemDescription),
      data.preferredDate || '',
      data.preferredTime || '',
      data.whatsappConsent ? 'Yes' : 'No',
      CONFIG.DEFAULT_STATUS,
      '', // Internal Notes
      'Pending', // Company Notification Status (Column O)
      data.whatsappConsent ? 'Pending' : 'Skipped - No Consent', // WhatsApp Notification Status (Column P)
    ];

    sheet.appendRow(row);
    const rowNumber = sheet.getLastRow();

    return {
      bookingId: bookingId,
      submittedAt: submittedAt,
      rowNumber: rowNumber,
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Updates Columns O & P after notification attempts complete.
 * Failures here never delete or invalidate the saved booking.
 */
function updateNotificationStatuses_(rowNumber, companyStatus, whatsappStatus) {
  try {
    const sheet = getBookingsSheet_();
    sheet.getRange(rowNumber, 15, 1, 2).setValues([
      [escapeForSheet_(companyStatus), escapeForSheet_(whatsappStatus)],
    ]);
  } catch (err) {
    Logger.log('Failed to update notification status cells: ' + err.message);
  }
}
