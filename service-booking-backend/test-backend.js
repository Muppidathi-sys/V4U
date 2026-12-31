/**
 * Local test harness for the Google Apps Script backend (PRD Sections 15.2 & 15.3).
 * Run with: node service-booking-backend/test-backend.js
 */
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function createMockEnv(options = {}) {
  const rows = [];
  const props = new Map(Object.entries(options.properties || {}));
  const cacheMap = new Map();
  const logs = [];
  const emails = [];
  const fetchCalls = [];
  let lockCount = 0;

  const mockSheet = {
    getLastRow: () => rows.length,
    appendRow: (row) => rows.push([...row]),
    setFrozenRows: () => {},
    setColumnWidth: () => {},
    getRange: (rowOrA1, col, numRows = 1, numCols = 1) => {
      if (typeof rowOrA1 === 'string') {
        return {
          setDataValidation: () => {},
          setWrap: () => {},
        };
      }
      return {
        getValues: () => {
          const out = [];
          for (let r = 0; r < numRows; r++) {
            const idx = rowOrA1 - 1 + r;
            const src = rows[idx] || [];
            out.push(src.slice(col - 1, col - 1 + numCols));
          }
          return out;
        },
        setValues: (matrix) => {
          for (let r = 0; r < matrix.length; r++) {
            const idx = rowOrA1 - 1 + r;
            while (rows.length <= idx) rows.push([]);
            for (let c = 0; c < matrix[r].length; c++) {
              rows[idx][col - 1 + c] = matrix[r][c];
            }
          }
        },
        setValue: (val) => {
          const idx = rowOrA1 - 1;
          while (rows.length <= idx) rows.push([]);
          rows[idx][col - 1] = val;
        },
        setFontWeight: () => {},
        setBackground: () => {},
        setFontColor: () => {},
      };
    },
  };

  const mockSpreadsheet = {
    getSheetByName: () => mockSheet,
    insertSheet: () => mockSheet,
  };

  const ctx = {
    rows,
    props,
    emails,
    fetchCalls,
    logs,
    getLockCount: () => lockCount,
    Logger: { log: (msg) => logs.push(String(msg)) },
    SpreadsheetApp: {
      openById: () => mockSpreadsheet,
      getActiveSpreadsheet: () => mockSpreadsheet,
      newDataValidation: () => ({
        requireValueInList: () => ({
          setAllowInvalid: () => ({
            build: () => ({}),
          }),
        }),
      }),
    },
    LockService: {
      getScriptLock: () => ({
        tryLock: () => {
          lockCount++;
          return options.lockFails ? false : true;
        },
        releaseLock: () => {},
      }),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (k) => (props.has(k) ? props.get(k) : null),
        setProperty: (k, v) => props.set(k, String(v)),
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (k) => (cacheMap.has(k) ? cacheMap.get(k) : null),
        put: (k, v) => cacheMap.set(k, String(v)),
      }),
    },
    MailApp: {
      sendEmail: (payload) => {
        if (options.emailFails) throw new Error('SMTP failure');
        emails.push(payload);
      },
    },
    UrlFetchApp: {
      fetch: (url, params) => {
        fetchCalls.push({ url, params });
        if (options.waThrows) throw new Error('Network error');
        const status = options.waStatusCode || 200;
        return {
          getResponseCode: () => status,
          getContentText: () =>
            status === 200 ? '{"messages":[{"id":"wamid.123"}]}' : '{"error":"invalid"}',
        };
      },
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (text) => ({
        text,
        setMimeType() {
          return this;
        },
        getContent() {
          return this.text;
        },
      }),
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'SHA_256' },
      computeDigest: (_alg, value) =>
        Array.from(crypto.createHash('sha256').update(value).digest()),
      formatDate: (date, _tz, fmt) => {
        const y = '2026';
        const m = '12';
        const d = '31';
        if (fmt === 'yyyyMMdd') return `${y}${m}${d}`;
        if (fmt === 'yyyy-MM-dd') return `${y}-${m}-${d}`;
        return `${y}-${m}-${d} 12:00:00`;
      },
    },
  };

  vm.createContext(ctx);
  const backendDir = __dirname;
  for (const file of [
    'Config.gs',
    'Validation.gs',
    'BookingService.gs',
    'NotificationService.gs',
    'Code.gs',
  ]) {
    vm.runInContext(fs.readFileSync(path.join(backendDir, file), 'utf8'), ctx, {
      filename: file,
    });
  }

  return ctx;
}

function post(ctx, body) {
  const contents = typeof body === 'string' ? body : JSON.stringify(body);
  const out = ctx.doPost({ postData: { contents } });
  return JSON.parse(out.getContent());
}

const VALID_PAYLOAD = {
  customerName: 'Arun',
  mobileNumber: '9876543210',
  serviceCategory: 'Plumbing',
  specificService: 'Tap repair',
  area: 'Ambasamudram',
  address: '12 Main Road, Ambasamudram',
  problemDescription: 'Water is leaking from the kitchen tap.',
  preferredDate: '2027-01-02',
  preferredTime: 'Morning',
  whatsappConsent: true,
  website: '',
};

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`PASS: ${name}`);
}

// 1. Health check (doGet)
test('doGet returns ready JSON without leaking secrets', () => {
  const ctx = createMockEnv({ properties: { WHATSAPP_ACCESS_TOKEN: 'SECRET' } });
  const res = JSON.parse(ctx.doGet().getContent());
  assert.equal(res.success, true);
  assert.equal(res.status, 'ready');
  assert.ok(!JSON.stringify(res).includes('SECRET'));
});

// 2. Valid booking + ID generation + Sheet columns A-P
test('valid booking saves row, generates SRV-20261231-001, sends email & WhatsApp', () => {
  const ctx = createMockEnv({
    properties: {
      COMPANY_NOTIFICATION_EMAIL: 'coord@example.com',
      WHATSAPP_PHONE_NUMBER_ID: '123456',
      WHATSAPP_ACCESS_TOKEN: 'test-token',
    },
  });
  ctx.setupBookingsSheet();
  const res = post(ctx, VALID_PAYLOAD);
  assert.equal(res.success, true);
  assert.equal(res.bookingId, 'SRV-20261231-001');
  assert.equal(ctx.rows.length, 2); // header + 1 row
  assert.equal(ctx.rows[1][0], 'SRV-20261231-001');
  assert.equal(ctx.rows[1][3], "'9876543210"); // text-formatted phone
  assert.equal(ctx.rows[1][12], 'New');
  assert.equal(ctx.rows[1][14], 'Sent'); // Company notification
  assert.equal(ctx.rows[1][15], 'Sent'); // WhatsApp notification
  assert.equal(ctx.emails.length, 1);
  assert.equal(ctx.fetchCalls.length, 1);
  assert.equal(ctx.getLockCount(), 1);
});

// 3. Sequential booking IDs never collide
test('multiple bookings generate sequential unique IDs', () => {
  const ctx = createMockEnv();
  const r1 = post(ctx, VALID_PAYLOAD);
  const r2 = post(ctx, { ...VALID_PAYLOAD, mobileNumber: '9876543211' });
  const r3 = post(ctx, { ...VALID_PAYLOAD, mobileNumber: '9876543212' });
  assert.equal(r1.bookingId, 'SRV-20261231-001');
  assert.equal(r2.bookingId, 'SRV-20261231-002');
  assert.equal(r3.bookingId, 'SRV-20261231-003');
  assert.equal(ctx.rows.length, 4); // header + 3 rows
});

// 4. Malformed JSON
test('malformed JSON returns clean error without stack trace', () => {
  const ctx = createMockEnv();
  const res = post(ctx, '{not valid json');
  assert.equal(res.success, false);
  assert.ok(!res.message.toLowerCase().includes('syntaxerror'));
  assert.equal(ctx.rows.length, 0);
});

// 5. Missing required fields
test('missing required fields rejected', () => {
  const ctx = createMockEnv();
  assert.equal(post(ctx, { ...VALID_PAYLOAD, customerName: '   ' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, mobileNumber: '' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, address: '' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, area: '' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, problemDescription: '' }).success, false);
});

// 6. Invalid category, specific service, and custom Other
test('rejects unsupported category/service and allows Other: description', () => {
  const ctx = createMockEnv();
  assert.equal(post(ctx, { ...VALID_PAYLOAD, serviceCategory: 'Roofing' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, specificService: 'Brake issue' }).success, false);
  const custom = post(ctx, {
    ...VALID_PAYLOAD,
    specificService: 'Other: Overhead tank float valve',
  });
  assert.equal(custom.success, true);
});

// 7. Length limits & past date & honeypot
test('enforces max lengths, rejects past date, blocks honeypot', () => {
  const ctx = createMockEnv();
  assert.equal(
    post(ctx, { ...VALID_PAYLOAD, problemDescription: 'x'.repeat(501) }).success,
    false
  );
  assert.equal(post(ctx, { ...VALID_PAYLOAD, preferredDate: '2026-12-30' }).success, false);
  assert.equal(post(ctx, { ...VALID_PAYLOAD, website: 'http://bot.example' }).success, false);
});

// 8. Formula injection neutralization
test('neutralizes spreadsheet formula injection', () => {
  const ctx = createMockEnv();
  const res = post(ctx, {
    ...VALID_PAYLOAD,
    customerName: '=HYPERLINK("http://evil","Click")',
  });
  assert.equal(res.success, true);
  assert.equal(ctx.rows[1][2].charAt(0), "'");
});

// 9. WhatsApp consent = false skips message
test('skips WhatsApp when consent is false while saving booking', () => {
  const ctx = createMockEnv({
    properties: {
      WHATSAPP_PHONE_NUMBER_ID: '123456',
      WHATSAPP_ACCESS_TOKEN: 'test-token',
    },
  });
  const res = post(ctx, { ...VALID_PAYLOAD, whatsappConsent: false });
  assert.equal(res.success, true);
  assert.equal(ctx.fetchCalls.length, 0);
  assert.equal(ctx.rows[1][11], 'No');
  assert.equal(ctx.rows[1][15], 'Skipped - No Consent');
});

// 10. WhatsApp failure does not delete or fail the saved booking
test('WhatsApp API failure keeps booking saved and marks status Failed', () => {
  const ctx = createMockEnv({
    properties: {
      COMPANY_NOTIFICATION_EMAIL: 'coord@example.com',
      WHATSAPP_PHONE_NUMBER_ID: '123456',
      WHATSAPP_ACCESS_TOKEN: 'invalid-token',
    },
    waStatusCode: 401,
  });
  const res = post(ctx, VALID_PAYLOAD);
  assert.equal(res.success, true);
  assert.equal(ctx.rows[1][14], 'Sent');
  assert.equal(ctx.rows[1][15], 'Failed');
});

// 11. Company email failure does not affect WhatsApp or saved booking
test('company email failure keeps booking saved and marks status Failed', () => {
  const ctx = createMockEnv({
    properties: {
      COMPANY_NOTIFICATION_EMAIL: 'coord@example.com',
      WHATSAPP_PHONE_NUMBER_ID: '123456',
      WHATSAPP_ACCESS_TOKEN: 'test-token',
    },
    emailFails: true,
  });
  const res = post(ctx, VALID_PAYLOAD);
  assert.equal(res.success, true);
  assert.equal(ctx.rows[1][14], 'Failed');
  assert.equal(ctx.rows[1][15], 'Sent');
});

// 12. Manual WhatsApp retry picks up Failed row only
test('retryPendingWhatsAppNotifications retries Failed consented rows only', () => {
  const ctx = createMockEnv({
    properties: {
      WHATSAPP_PHONE_NUMBER_ID: '123456',
      WHATSAPP_ACCESS_TOKEN: 'test-token',
    },
    waStatusCode: 401,
  });
  post(ctx, VALID_PAYLOAD);
  post(ctx, { ...VALID_PAYLOAD, mobileNumber: '9876543211', whatsappConsent: false });
  assert.equal(ctx.rows[1][15], 'Failed');
  assert.equal(ctx.rows[2][15], 'Skipped - No Consent');

  // Switch API to succeed and run manual retry
  ctx.UrlFetchApp.fetch = () => ({ getResponseCode: () => 200 });
  const summary = ctx.retryPendingWhatsAppNotifications();
  assert.equal(summary.retried, 1);
  assert.equal(summary.sent, 1);
  assert.equal(ctx.rows[1][15], 'Sent');
  assert.equal(ctx.rows[2][15], 'Skipped - No Consent');
});

// 13. Rate limit rejects 6th rapid request from same mobile
test('rate limiter blocks repeated burst exceeding limit', () => {
  const ctx = createMockEnv();
  for (let i = 0; i < 5; i++) {
    assert.equal(post(ctx, VALID_PAYLOAD).success, true);
  }
  const sixth = post(ctx, VALID_PAYLOAD);
  assert.equal(sixth.success, false);
  assert.ok(sixth.message.toLowerCase().includes('too many'));
});

console.log(`\nALL ${passed} BACKEND & NOTIFICATION TESTS PASSED`);
