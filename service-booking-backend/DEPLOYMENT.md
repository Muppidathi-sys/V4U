# Backend Deployment Guide — Google Sheets + Apps Script

This folder contains the complete MVP backend specified in [service-booking-website-prd.md](../service-booking-website-prd.md).

## Files

| File | Purpose |
| --- | --- |
| `Config.gs` | Sheet name (`Bookings`), headers (`A–P`), allowed categories/services, limits, rate-limit settings |
| `Validation.gs` | Server-side validation, honeypot check, formula-injection escaping, `CacheService` rate limiter |
| `BookingService.gs` | `LockService` collision-free ID generator (`SRV-YYYYMMDD-001`) and sheet row storage |
| `NotificationService.gs` | Company email alerts (`MailApp`), WhatsApp Cloud API template sender, and manual retry helper |
| `Code.gs` | `doGet`, `doPost`, `setupBookingsSheet()`, and `testSampleBooking()` |
| `appsscript.json` | Web App config and minimal OAuth scopes |
| `test-backend.js` | Local Node test harness for PRD Sections 15.2 & 15.3 |

---

## 1. Run Local Verification Tests

```bash
node service-booking-backend/test-backend.js
```

---

## 2. Create Google Sheet & Apps Script Project

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., **V4U Bookings**).
2. Keep sharing restricted to authorized company coordinators only.
3. Click **Extensions → Apps Script**.
4. Rename the project to **V4U Service Booking Backend**.
5. Replace the default `Code.gs` with `service-booking-backend/Code.gs`.
6. Create 4 script files (**+ → Script**) with these exact names and paste their contents:
   - `Config` (from `Config.gs`)
   - `Validation` (from `Validation.gs`)
   - `BookingService` (from `BookingService.gs`)
   - `NotificationService` (from `NotificationService.gs`)
7. Open **Project Settings → Show "appsscript.json" manifest file in editor**, then replace its contents with `appsscript.json`.

---

## 3. Initialize the `Bookings` Sheet

1. In the Apps Script editor, select **`setupBookingsSheet`** from the function dropdown.
2. Click **Run** and approve the Google Sheets / email permissions prompt.
3. Confirm your spreadsheet now has a **`Bookings`** tab with frozen headers **A–P**, column widths, text wrapping, and a status dropdown on column **M** (`New`, `Contacted`, `Confirmed`, `Technician Assigned`, `In Progress`, `Completed`, `Cancelled`).

---

## 4. Configure Script Properties (Secrets)

Open **Project Settings → Script Properties → Add script property**.

### Company email notification (recommended)
| Property | Example |
| --- | --- |
| `COMPANY_NOTIFICATION_EMAIL` | `your-coordinator@yourdomain.com` |

### Optional WhatsApp Cloud API (Phase 3)
Add these **only after** creating your Meta developer app, test/production phone number, and approved `service_booking_confirmation` template:

| Property | Example / Default |
| --- | --- |
| `WHATSAPP_PHONE_NUMBER_ID` | Meta Phone Number ID |
| `WHATSAPP_ACCESS_TOKEN` | Permanent/system user token |
| `WHATSAPP_GRAPH_VERSION` | `v21.0` |
| `WHATSAPP_TEMPLATE_NAME` | `service_booking_confirmation` |
| `WHATSAPP_TEMPLATE_LANG` | `en` |
| `WHATSAPP_DEFAULT_COUNTRY_CODE` | `91` |

> Never paste access tokens into frontend code, `.env` files, or the Google Sheet.

---

## 5. Smoke Test Inside Apps Script

1. Select **`testSampleBooking`** and click **Run**.
2. Open **Execution log** — verify `{ "success": true, "bookingId": "SRV-...", ... }`.
3. Confirm the row appears in `Bookings` (then delete that test row).

---

## 6. Deploy as Web App & Connect React Frontend

1. Click **Deploy → New deployment**.
2. Choose type: **Web app**.
3. Settings:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy** and copy the Web App URL (`https://script.google.com/macros/s/.../exec`).
5. Create `service-booking-website/.env`:
   ```env
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
6. Restart `npm run dev` (or rebuild and redeploy your React site).

> **Note:** When you update Apps Script code later, go to **Deploy → Manage deployments → Edit → Version: New version → Deploy** so the existing Web App URL runs the updated code.

---

## 7. Manual WhatsApp Retry (When Needed)

If WhatsApp fails for a consented booking (e.g., temporary token expiry or outage), column **P** is recorded as `Failed`. After fixing the issue, run **`retryPendingWhatsAppNotifications`** manually from the Apps Script editor. It retries only consented rows marked `Failed` or `Pending Retry`.
