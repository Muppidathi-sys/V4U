# V4U — Service Booking Website (MVP)

Implementation of the [Service Booking Website PRD](./service-booking-website-prd.md) using **React (Vite)** for the frontend and **Google Apps Script + Google Sheets** for the backend.

## Project Structure

```text
V4U/
├── service-booking-website/      # React + Vite frontend
│   ├── src/
│   │   ├── components/           # Header, Footer, ServiceCard, BookingForm, FormField, ServiceIcon
│   │   ├── pages/                # Home, Services, Booking, Contact, Privacy
│   │   ├── data/                 # siteConfig.js, services.js, serviceAreas.js
│   │   ├── services/             # bookingApi.js
│   │   ├── styles/               # global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── service-booking-backend/      # Google Apps Script backend
│   ├── Code.gs                   # doGet / doPost web app entry points + sheet setup
│   ├── Config.gs                 # Headers, allowed services, validation limits
│   ├── Validation.gs             # Input validation, honeypot, formula-injection escaping
│   ├── BookingService.gs         # Lock-safe unique ID generator & sheet row writer
│   ├── NotificationService.gs    # Company email + WhatsApp Cloud API confirmation
│   └── appsscript.json
│
└── service-booking-website-prd.md
```

---

## Step 1 — Run the React Website Locally (Phase 1)

```bash
cd service-booking-website
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Customize Business Details Before Launch

Edit these three config files (no invented contact details are included):

1. `service-booking-website/src/data/siteConfig.js` — Brand name, phone, WhatsApp number, email, address, business hours, and consent wording.
2. `service-booking-website/src/data/services.js` — Service categories and specific services (keep synchronized with `service-booking-backend/Config.gs`).
3. `service-booking-website/src/data/serviceAreas.js` — Serviceable towns and appointment time slots.

---

## Step 2 — Set Up Google Sheets & Apps Script (Phase 2)

1. Create a new Google Sheet (keep it private to authorized staff).
2. Open **Extensions → Apps Script** inside the Sheet.
3. Copy each file from `service-booking-backend/` into the Apps Script project:
   - `Code.gs`
   - `Config.gs`
   - `Validation.gs`
   - `BookingService.gs`
   - `NotificationService.gs`
   - Enable **Project Settings → Show "appsscript.json" manifest file in editor** and replace its contents with `appsscript.json`.
4. Run **`setupBookingsSheet`** once from the editor to create the `Bookings` tab with columns `A–P` and status dropdown validation (`New`, `Contacted`, `Confirmed`, `Technician Assigned`, `In Progress`, `Completed`, `Cancelled`).
5. In **Project Settings → Script Properties**, add:
   - `COMPANY_NOTIFICATION_EMAIL` — optional email address for new booking alerts.
   - `SPREADSHEET_ID` — only required if the Apps Script project is standalone rather than bound to the Sheet.
6. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Copy the deployed URL (`https://script.google.com/macros/s/.../exec`).
8. In `service-booking-website/`, create `.env` from `.env.example` and set:
   ```env
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
9. Restart the Vite dev server (or redeploy your hosting build).

---

## Step 3 — Optional WhatsApp Cloud API Setup (Phase 3)

Once your Meta Developer App and WhatsApp Business Platform number are ready and the `service_booking_confirmation` template is approved, add these **Script Properties** in Apps Script (never in frontend code or the Sheet):

- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_GRAPH_VERSION` (optional, default `v21.0`)
- `WHATSAPP_TEMPLATE_NAME` (optional, default `service_booking_confirmation`)
- `WHATSAPP_TEMPLATE_LANG` (optional, default `en`)
- `WHATSAPP_DEFAULT_COUNTRY_CODE` (optional, default `91`)

Bookings are always saved **before** notifications run. A WhatsApp failure never deletes or invalidates a booking; status is recorded in columns **O** (`Company Notification Status`) and **P** (`WhatsApp Notification Status`).

---

## Step 4 — Build & Launch Checklist (Phase 4)

```bash
cd service-booking-website
npm run build
npm run preview
```

- Verify on mobile and desktop viewports.
- Confirm all business contact details and service areas in `src/data/`.
- Confirm `Privacy Notice` is accurate and linked.
- Confirm Google Sheet access is restricted to company coordinators.
- Submit a real end-to-end test booking and verify:
  - Unique booking ID (`SRV-YYYYMMDD-001`) appears on screen only after save succeeds.
  - Row appears in `Bookings` sheet with status `New`.
  - Company notification arrives (if configured).
  - Customer WhatsApp message sends only when consent is checked and API credentials are set.
# V4U
