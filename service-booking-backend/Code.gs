/**
 * V4U Service Booking Backend — Web App Entry Points
 *
 * Deploy as Web App:
 *   - Execute as: Me
 *   - Who has access: Anyone
 */

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Simple health check endpoint. Does not expose spreadsheet IDs or credentials.
 */
function doGet() {
  return jsonResponse_({
    success: true,
    service: 'V4U Service Booking API',
    status: 'ready',
  });
}

/**
 * Receives booking requests as JSON (sent via text/plain or application/json).
 */
function doPost(e) {
  let rawPayload;
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({
        success: false,
        message: 'We could not submit your request. Please try again.',
      });
    }
    rawPayload = JSON.parse(e.postData.contents);
  } catch (parseErr) {
    return jsonResponse_({
      success: false,
      message: 'We could not read your request. Please try again.',
    });
  }

  const validation = validateBookingPayload_(rawPayload);
  if (!validation.valid) {
    return jsonResponse_({
      success: false,
      message: validation.message,
    });
  }

  const data = validation.data;

  // Basic rate-limiting guard against repeated spam bursts (PRD Section 11.3)
  const rateCheck = checkRateLimit_(data.mobileNumber);
  if (!rateCheck.allowed) {
    return jsonResponse_({
      success: false,
      message: rateCheck.message,
    });
  }

  // Step 1: Save booking safely first (PRD Section 7 & 9.7)
  let saved;
  try {
    saved = saveBookingRow_(data);
  } catch (saveErr) {
    Logger.log('Booking save failed: ' + saveErr.message);
    return jsonResponse_({
      success: false,
      message: 'We could not submit your request. Please try again.',
    });
  }

  // Step 2: Send notifications independently (never fail the saved booking)
  const companyStatus = sendCompanyNotification_(
    saved.bookingId,
    saved.submittedAt,
    data
  );
  const whatsappStatus = sendWhatsAppConfirmation_(saved.bookingId, data);

  updateNotificationStatuses_(saved.rowNumber, companyStatus, whatsappStatus);

  return jsonResponse_({
    success: true,
    bookingId: saved.bookingId,
    message:
      'Your service request has been received successfully. Our team will contact you shortly to confirm the details.',
  });
}

/**
 * Run once manually from the Apps Script editor to initialize the Bookings sheet
 * and add clean headers + status dropdown validation (PRD Section 8.4).
 */
function setupBookingsSheet() {
  const sheet = getBookingsSheet_();

  const headerRange = sheet.getRange(1, 1, 1, CONFIG.HEADERS.length);
  headerRange.setValues([CONFIG.HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0F5C5C');
  headerRange.setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);

  // Add status dropdown validation to Column M (Booking Status)
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(
      [
        'New',
        'Contacted',
        'Confirmed',
        'Technician Assigned',
        'In Progress',
        'Completed',
        'Cancelled',
      ],
      true
    )
    .setAllowInvalid(false)
    .build();
  sheet.getRange('M2:M1000').setDataValidation(statusRule);

  // Clean column widths for coordinator readability
  const widths = [
    170, 155, 160, 130, 140, 175, 150, 260, 260, 120, 110, 125, 155, 220, 175,
    180,
  ];
  for (let i = 0; i < widths.length; i++) {
    sheet.setColumnWidth(i + 1, widths[i]);
  }
  sheet.getRange('H2:I1000').setWrap(true);
  sheet.getRange('N2:N1000').setWrap(true);

  Logger.log('Bookings sheet initialized successfully.');
}

/**
 * Manual smoke test inside the Apps Script editor.
 * Submits one sample booking through doPost(e) and logs the JSON response.
 * Delete the test row from the Bookings sheet after verifying.
 */
function testSampleBooking() {
  const tomorrow = new Date(Date.now() + 86400000);
  const preferredDate = Utilities.formatDate(
    tomorrow,
    CONFIG.TIMEZONE,
    'yyyy-MM-dd'
  );

  const sampleEvent = {
    postData: {
      contents: JSON.stringify({
        customerName: 'TEST - Arun',
        mobileNumber: '9876543210',
        serviceCategory: 'Plumbing',
        specificService: 'Tap repair',
        area: 'Ambasamudram',
        address: 'Sample test address — safe to delete',
        problemDescription: 'Smoke test booking from Apps Script editor.',
        preferredDate: preferredDate,
        preferredTime: 'Morning',
        whatsappConsent: false,
        website: '',
      }),
    },
  };

  const result = doPost(sampleEvent);
  Logger.log(result.getContent());
}
