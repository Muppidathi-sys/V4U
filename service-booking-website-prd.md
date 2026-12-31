# Service Booking Website --- Product Requirements Document (PRD)

**Document status:** MVP specification\
**Version:** 1.0\
**Last updated:** 31 December 2026

------------------------------------------------------------------------

## 1. Product overview

### 1.1 Purpose

Build a simple, mobile-friendly website where customers can request
local repair and home services, including plumbing, electrical work,
air-conditioning service, two-wheeler repair, four-wheeler repair, and
carpentry.

Customers submit a booking request through a custom-designed form on the
website. The company receives the request, contacts the customer,
confirms the details, and manually assigns a suitable technician.

### 1.2 Business operating model

The platform is company-managed:

1.  A customer visits the website and selects a service.
2.  The customer submits the booking form.
3.  The booking is saved to Google Sheets through Google Apps Script.
4.  The company receives a booking notification and contacts the
    customer.
5.  The company confirms the appointment and assigns a technician.
6.  The technician completes the service.
7.  The company updates the booking status internally.

**Important:** Customers contact the company/platform, not individual
technicians. Technician assignment and customer communication are
handled by the company.

### 1.3 MVP principles

-   Keep the first version simple and affordable.
-   Use a custom website UI, not a Google Forms interface.
-   Use Google Sheets as the initial booking database.
-   Use Google Apps Script as the backend endpoint.
-   Handle technician assignment manually.
-   Do not require customers to create accounts.
-   Do not require technicians to log in.
-   Do not build an admin dashboard in the MVP.

------------------------------------------------------------------------

## 2. Goals and non-goals

### 2.1 Goals

-   Let customers understand the services offered.
-   Let customers submit a service request easily from a mobile or
    desktop browser.
-   Collect the information needed to contact the customer and
    understand the issue.
-   Store each booking request in Google Sheets.
-   Notify the company when a new booking arrives.
-   Send a WhatsApp confirmation or acknowledgement when the WhatsApp
    integration is configured.
-   Allow the company to follow up and assign technicians manually.

### 2.2 Out of scope for the MVP

-   Customer registration and login.
-   Technician registration and login.
-   Admin dashboard or role-based access.
-   Automatic technician assignment.
-   Online payments, deposits, or refunds.
-   Live technician tracking.
-   In-app chat.
-   Customer ratings and reviews.
-   Technician availability calendar.
-   Automated pricing or quotation engine.
-   Native Android or iOS applications.

These can be considered in a later phase if the business needs them.

------------------------------------------------------------------------

## 3. Target users

### 3.1 Customer

A person who needs a repair or maintenance service and wants the company
to arrange it.

Needs: - Understand available services. - Submit a request without
creating an account. - Provide contact and location details. - Receive
acknowledgement that the request was received. - Be contacted by the
company to confirm the appointment.

### 3.2 Company coordinator

The person or team handling incoming bookings.

Needs: - Receive new booking details. - Contact the customer. - Confirm
the service, date, time, and address. - Assign a technician manually. -
Track progress using the Google Sheet.

### 3.3 Technician

A service professional assigned by the company.

For the MVP, technicians do not use the website. The company contacts
and coordinates with them outside the platform.

------------------------------------------------------------------------

## 4. Services and categories

The initial service categories are:

  -----------------------------------------------------------------------
  Category                            Example specific services
  ----------------------------------- -----------------------------------
  Plumbing                            Tap repair, pipe leakage, washbasin
                                      repair, toilet repair, water tank
                                      work, drainage blockage

  Electrical                          Fan installation, switch/socket
                                      repair, wiring issue, light
                                      installation, power issue

  AC service                          General service, installation,
                                      uninstallation, gas-related
                                      inspection, cooling issue

  Two-wheeler                         General service, starting problem,
                                      brake issue, tyre/puncture, battery
                                      issue

  Four-wheeler                        General service, battery issue,
                                      brake inspection, AC issue,
                                      starting problem

  Carpentry                           Door repair, furniture repair,
                                      shelf installation, lock/hinge work
  -----------------------------------------------------------------------

The list is configurable. The company should be able to add, remove, or
rename categories and specific services without redesigning the whole
booking flow.

**MVP implementation:** The category and specific-service options can
initially be maintained in the website's configuration. A later version
may move them into a database or admin interface.

------------------------------------------------------------------------

## 5. Website structure

### 5.1 Home page

Purpose: Explain the service and direct visitors to make a booking.

Suggested sections: 1. Header with logo, navigation, and booking
call-to-action. 2. Hero section with a clear service message and "Book a
Service" button. 3. Service category cards. 4. "How it works" section.
5. Why choose the company. 6. Service-area information. 7. Contact
details and footer.

Suggested primary call-to-action: **Book a Service**

### 5.2 Services page

Display all service categories with: - Category name. - Short
description. - Example services. - Relevant image or icon. - Button to
book that service.

Selecting a service should open the booking page with that category
preselected, where practical.

### 5.3 Booking page

Display the custom booking form described in Section 6.

The form must be responsive and usable on mobile devices.

### 5.4 Contact page

Display: - Company phone number. - WhatsApp contact option, if
available. - Business address or service-area details. - Business hours,
once confirmed. - Contact form only if it is needed separately from
service booking.

Do not invent business contact details. Populate these from the
company's confirmed information.

------------------------------------------------------------------------

## 6. Booking form requirements

### 6.1 Form fields

  -------------------------------------------------------------------------
  Field            Type                          Required Description
  ---------------- ---------------- --------------------- -----------------
  Customer name    Text                               Yes Customer's name

  Mobile number    Tel                                Yes Number the
                                                          company can call

  Service category Select                             Yes Plumbing,
                                                          Electrical, AC,
                                                          Two-wheeler,
                                                          Four-wheeler, or
                                                          Carpenter

  Specific service Select                             Yes Options change
                                                          based on selected
                                                          category

  Area / town      Text or select                     Yes Locality where
                                                          service is
                                                          required

  Complete address Textarea                           Yes Address where the
                                                          service is
                                                          required

  Problem          Textarea                           Yes Short description
  description                                             of the issue

  Preferred date   Date                          Optional Customer's
                                                          preferred service
                                                          date

  Preferred time   Select                        Optional Customer's
                                                          preferred time
                                                          slot

  WhatsApp consent Checkbox              Yes, if WhatsApp Customer agrees
                                    messages will be sent to receive
                                                          booking-related
                                                          WhatsApp messages
  -------------------------------------------------------------------------

The business should decide the available service areas and time slots
before launch.

### 6.2 Dynamic service selection

-   Initially, the specific-service field is disabled or shows a prompt.
-   When the customer selects a category, show only the services
    belonging to that category.
-   If the category changes, clear the previously selected specific
    service.
-   Include an "Other" option where appropriate.
-   If "Other" is selected, show an additional text field for the
    customer to describe the service.

### 6.3 Validation

-   Customer name must not be blank.
-   Mobile number must be validated for the supported country format.
-   Service category and specific service must be selected.
-   Area and complete address must be provided.
-   Problem description must have a reasonable maximum length.
-   Preferred date, if entered, must not be in the past.
-   WhatsApp consent must be captured before sending WhatsApp messages.
-   Show clear, field-level error messages.
-   Prevent repeated submissions while a request is being processed.

### 6.4 Submission states

The form should support: - **Idle:** Form is ready. - **Submitting:**
Show a loading indicator and prevent duplicate submission. -
**Success:** Show the booking reference and confirmation that the
company will contact the customer. - **Error:** Show a friendly error
and allow the customer to retry.

Do not show a success message until the backend confirms that the
booking was saved.

### 6.5 Suggested success message

"Your service request has been received successfully. Our team will
contact you shortly to confirm the details."

Display the generated booking ID on the success screen.

------------------------------------------------------------------------

## 7. Booking workflow

``` text
Customer opens website
        |
        v
Selects a service
        |
        v
Completes custom booking form
        |
        v
Frontend validates form
        |
        v
Google Apps Script receives request
        |
        v
Validate and sanitize submitted data
        |
        v
Generate unique booking ID
        |
        v
Save booking in Google Sheets
        |
        +------------------------------+
        |                              |
        v                              v
Return success to website       Send company notification
        |                              |
        v                              v
Show booking reference           Company reviews booking
                                       |
                                       v
                                Company contacts customer
                                       |
                                       v
                                Confirm appointment
                                       |
                                       v
                                Assign technician manually
                                       |
                                       v
                                Complete service
                                       |
                                       v
                                Update booking status
```

The booking should be saved before any notification is attempted. A
WhatsApp notification failure must not delete or invalidate a
successfully saved booking.

------------------------------------------------------------------------

## 8. Technical architecture

### 8.1 Architecture overview

``` text
Customer browser
      |
      v
Company website
(Custom UI and booking form)
      |
      | HTTPS POST
      v
Google Apps Script Web App
      |
      +---- Validate request
      |
      +---- Generate booking ID
      |
      +---- Save booking
      |        |
      |        v
      |   Google Sheets
      |
      +---- Notify company
      |
      +---- WhatsApp Cloud API
      |
      v
JSON response
      |
      v
Website success/error state
```

### 8.2 Frontend

Responsibilities: - Render website pages. - Display service categories
and descriptions. - Render the custom booking form. - Update
specific-service options when the category changes. - Validate form
values before submission. - Send the booking request to Apps Script. -
Display loading, success, and error states.

The frontend must not contain the WhatsApp access token or other private
API credentials.

### 8.3 Backend --- Google Apps Script

Responsibilities: - Receive booking requests through `doPost(e)`. -
Parse and validate request data. - Sanitize user input. - Generate a
unique booking ID. - Append the booking to Google Sheets. - Trigger
notifications after the booking is saved. - Return a JSON response to
the website.

Suggested endpoint pattern:

`https://script.google.com/macros/s/DEPLOYMENT_ID/exec`

The actual deployment URL must be used in the website configuration.

### 8.4 Database --- Google Sheets

Create a spreadsheet with a sheet named `Bookings`.

Suggested columns:

  Column   Field
  -------- ------------------------------
  A        Booking ID
  B        Submitted At
  C        Customer Name
  D        Mobile Number
  E        Service Category
  F        Specific Service
  G        Area / Town
  H        Complete Address
  I        Problem Description
  J        Preferred Date
  K        Preferred Time
  L        WhatsApp Consent
  M        Booking Status
  N        Internal Notes
  O        Company Notification Status
  P        WhatsApp Notification Status

Suggested initial booking status values: - New - Contacted - Confirmed -
Technician Assigned - In Progress - Completed - Cancelled

The company can update the status and internal notes directly in Google
Sheets.

### 8.5 Booking ID

Generate a unique booking reference for each accepted request.

Example format:

`SRV-20261231-001`

The exact format can be changed. The backend must ensure that IDs do not
collide, including when two requests arrive close together. Use an
appropriate Apps Script lock while generating the sequence and writing
the row.

### 8.6 Example request payload

``` json
{
  "customerName": "Arun",
  "mobileNumber": "9876543210",
  "serviceCategory": "Plumbing",
  "specificService": "Tap Repair",
  "area": "Ambasamudram",
  "address": "Customer's complete service address",
  "problemDescription": "Water is leaking from the kitchen tap.",
  "preferredDate": "2027-01-02",
  "preferredTime": "Morning",
  "whatsappConsent": true
}
```

This is an example only. The website should send actual values entered
by the customer.

### 8.7 Example success response

``` json
{
  "success": true,
  "bookingId": "SRV-20261231-001",
  "message": "Your service request has been received."
}
```

### 8.8 Example error response

``` json
{
  "success": false,
  "message": "We could not submit your request. Please try again."
}
```

Do not expose stack traces, access tokens, spreadsheet IDs, or internal
implementation details in responses sent to the browser.

------------------------------------------------------------------------

## 9. WhatsApp notifications

### 9.1 Purpose

Send a booking acknowledgement to the customer after the booking has
been successfully saved.

A separate notification can be sent to the company or coordinator with
the booking details.

### 9.2 Recommended integration

Use the official **WhatsApp Business Platform Cloud API**.

A regular personal WhatsApp number cannot simply be used as an API
credential. The number must be onboarded for the WhatsApp Business
Platform. Depending on the number's eligibility and Meta's current
onboarding options, this may involve registering or migrating the
number. Confirm the current coexistence/migration options before using
an existing number, because the way the number is used in the WhatsApp
app may be affected.

### 9.3 Setup steps

1.  Create or use a Meta developer account.
2.  Create a Meta app and add the WhatsApp product.
3.  Start with the test WhatsApp number supplied in the API setup.
4.  Add an allowed recipient number for testing.
5.  Obtain the WhatsApp Phone Number ID and an access token.
6.  Create and submit a booking acknowledgement template for approval.
7.  Once approved, configure the production WhatsApp Business Platform
    number.
8.  Store credentials securely in Apps Script Script Properties.
9.  Test successful sends and failure handling before launch.

Meta may change onboarding screens and API version requirements. Follow
the current official Meta documentation during setup.

### 9.4 Customer opt-in

Before sending WhatsApp messages, collect clear consent from the
customer.

Suggested checkbox wording:

"I agree to receive WhatsApp messages about this service request."

Record the consent value with the booking. Do not send customer WhatsApp
messages if consent has not been provided.

### 9.5 Template message example

Template name: `service_booking_confirmation`

Suggested message:

``` text
Hello {{1}},

We have received your service request.

Booking ID: {{2}}
Service: {{3}}
Location: {{4}}
Preferred date: {{5}}
Preferred time: {{6}}

Our team will contact you shortly to confirm your appointment.

Thank you.
```

The template must be approved by Meta before it can be used for
business-initiated conversations. The exact template category and
approval requirements are determined by Meta.

### 9.6 WhatsApp API request concept

Apps Script sends an HTTPS POST request to the WhatsApp Cloud API
messages endpoint, using: - The configured Graph API version. - The
WhatsApp Phone Number ID. - A securely stored access token. - The
customer's phone number in the required international format. - The
approved template name and parameter values.

Do not put the access token in frontend JavaScript, HTML, a public
repository, or a Google Sheet.

### 9.7 Notification failure handling

-   Save the booking first.
-   Attempt WhatsApp notification after the save succeeds.
-   If WhatsApp sending fails, keep the booking.
-   Record the notification status as `Failed` or `Pending Retry`.
-   Log a safe error summary for the company.
-   Allow the company to contact the customer manually.
-   Do not automatically retry indefinitely.

A successful API response means the message was accepted by the API; it
does not necessarily prove that the recipient received or read it.
Delivery status can be tracked later using WhatsApp webhooks.

### 9.8 Company notification

For the MVP, notify the company through a practical channel such as
email or an approved WhatsApp template. Keep this separate from the
customer acknowledgement so that a customer notification failure does
not affect company awareness of the booking.

------------------------------------------------------------------------

## 10. User experience and design requirements

-   Mobile-first responsive design.
-   Clear service category names and descriptions.
-   Prominent booking action on the home page.
-   Short, easy-to-complete booking form.
-   Labels must remain visible; do not rely only on placeholders.
-   Use readable font sizes and sufficient contrast.
-   Show validation messages near the relevant fields.
-   Provide clear loading and submission feedback.
-   Avoid asking customers to create an account.
-   Do not expose technician personal phone numbers.
-   Keep the website's contact details and service areas accurate.

------------------------------------------------------------------------

## 11. Security, privacy, and reliability

### 11.1 Data protection

The booking form collects personal information such as a customer's
name, mobile number, and service address.

-   Collect only information needed to fulfil the request.
-   Publish a privacy notice explaining how booking details are used.
-   Restrict access to the Google Sheet to authorized company personnel.
-   Do not publish the spreadsheet to the web.
-   Do not place credentials in frontend code.
-   Avoid logging full customer addresses or phone numbers
    unnecessarily.
-   Define an appropriate retention and deletion process for old booking
    records.

### 11.2 Backend validation

Do not rely only on frontend validation. Apps Script must validate
required fields and acceptable values independently.

Validate: - Required fields. - Mobile number format. - Category and
specific-service values against allowed options. - Date format and date
rules. - Maximum lengths for text fields. - WhatsApp consent before
customer WhatsApp notification.

### 11.3 Abuse prevention

Because a public Apps Script endpoint can be called outside the
website: - Validate every request on the backend. - Set reasonable
field-length limits. - Add basic spam protection, such as a honeypot
field and rate-limiting strategy. - Consider CAPTCHA or another
anti-abuse service if spam becomes a problem. - Do not treat a hidden
frontend field or website-only check as authentication.

### 11.4 Reliability

-   Use a lock around operations that require unique sequence generation
    and row writing.
-   Handle malformed requests gracefully.
-   Return predictable JSON responses.
-   Keep booking storage independent from notification success.
-   Test concurrent submissions and notification failures.
-   Back up the Google Sheet periodically.

------------------------------------------------------------------------

## 12. Suggested project structure

One possible structure for the website:

``` text
service-booking-website/
|
|-- public/
|   |-- images/
|   |-- icons/
|
|-- src/
|   |-- components/
|   |   |-- Header
|   |   |-- Footer
|   |   |-- ServiceCard
|   |   |-- BookingForm
|   |   |-- FormField
|   |
|   |-- pages/
|   |   |-- Home
|   |   |-- Services
|   |   |-- Booking
|   |   |-- Contact
|   |
|   |-- data/
|   |   |-- services
|   |   |-- service-areas
|   |
|   |-- services/
|   |   |-- booking-api
|   |
|   |-- styles/
|   |
|   |-- App
|   |-- main
|
|-- README.md
```

Google Apps Script can be maintained as a separate project:

``` text
service-booking-backend/
|
|-- Code.gs
|-- Config.gs
|-- BookingService.gs
|-- NotificationService.gs
|-- Validation.gs
|-- appsscript.json
```

The exact frontend framework and hosting provider can be selected
separately. The architecture does not require a particular framework.

------------------------------------------------------------------------

## 13. Functional requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-01                   Display the home page   Must
                          and service categories  

  FR-02                   Display service details Must

  FR-03                   Open the booking form   Must

  FR-04                   Update specific-service Must
                          options based on        
                          category                

  FR-05                   Validate required form  Must
                          fields                  

  FR-06                   Submit booking data to  Must
                          Apps Script             

  FR-07                   Generate a unique       Must
                          booking ID              

  FR-08                   Save booking data to    Must
                          Google Sheets           

  FR-09                   Show a success message  Must
                          only after the booking  
                          is saved                

  FR-10                   Notify the company      Should
                          about a new booking     

  FR-11                   Send customer WhatsApp  Should
                          acknowledgement with    
                          consent                 

  FR-12                   Store notification      Should
                          status                  

  FR-13                   Allow company to update Must
                          booking status in       
                          Sheets                  

  FR-14                   Provide a contact page  Must

  FR-15                   Provide privacy         Must
                          information             
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 14. Acceptance criteria

The MVP is ready for launch when:

1.  A visitor can open the website on a mobile phone and desktop.
2.  The visitor can view all configured service categories.
3.  The visitor can select a category and see the correct specific
    services.
4.  The visitor cannot submit the form with missing required
    information.
5.  A valid booking is sent to the Apps Script endpoint.
6.  Apps Script validates the request and generates a unique booking ID.
7.  The booking is saved as a new row in the correct Google Sheet.
8.  The website displays the booking ID after the save succeeds.
9.  A failed save does not produce a false success message.
10. A WhatsApp failure does not remove a saved booking.
11. Customer WhatsApp messages are sent only when the required consent
    and API setup are in place.
12. The company can find the booking and update its status in Google
    Sheets.
13. The website does not expose private API credentials.
14. The privacy notice and business contact details are published.

------------------------------------------------------------------------

## 15. Testing plan

### 15.1 Form tests

-   Submit with every required field empty.
-   Submit with an invalid mobile number.
-   Change the category after selecting a specific service.
-   Select "Other" and enter a custom service description.
-   Enter a preferred date in the past.
-   Submit a valid request.
-   Double-click the submit button.
-   Test on a small mobile screen.

### 15.2 Backend tests

-   Send a valid request.
-   Send malformed JSON.
-   Omit required fields.
-   Send an unsupported service category.
-   Send values exceeding allowed lengths.
-   Submit multiple requests close together.
-   Confirm unique booking IDs.
-   Confirm each accepted request creates one row.

### 15.3 Notification tests

-   Test with Meta's test number and an allowed recipient.
-   Test with an approved template.
-   Test when WhatsApp consent is false.
-   Test when the API token is invalid.
-   Test when the recipient number is invalid.
-   Confirm a WhatsApp failure does not affect the saved booking.
-   Confirm notification status is recorded.

### 15.4 End-to-end test

Submit a booking from the live website and verify: - The success message
appears. - The booking ID is displayed. - The matching row appears in
Google Sheets. - The company notification is received. - The customer
WhatsApp acknowledgement is sent only when configured and consented to.

------------------------------------------------------------------------

## 16. Deployment plan

### Phase 1 --- Website

-   Finalize company name, logo, colors, service descriptions, service
    areas, and contact details.
-   Build the home, services, booking, and contact pages.
-   Build and validate the custom booking form.
-   Deploy the website to the selected hosting provider.

### Phase 2 --- Google Sheets and Apps Script

-   Create the Google Sheet and `Bookings` tab.
-   Add the required column headers.
-   Create the Apps Script project.
-   Implement request validation, booking ID generation, and row
    insertion.
-   Deploy Apps Script as a web app with the minimum permissions needed.
-   Configure the endpoint in the website.
-   Test the live booking flow.

### Phase 3 --- Notifications

-   Configure company notifications.
-   Create a Meta developer app.
-   Set up WhatsApp Cloud API test credentials.
-   Create and obtain approval for the message template.
-   Test with an allowed recipient.
-   Onboard the production business number after reviewing number
    migration/coexistence implications.
-   Store production credentials securely.
-   Enable customer WhatsApp notifications only after consent and
    end-to-end testing.

### Phase 4 --- Launch

-   Test on mobile and desktop.
-   Verify all service and contact information.
-   Publish the privacy notice.
-   Restrict Google Sheet access.
-   Submit a real test booking.
-   Monitor bookings and notification failures during the initial
    launch.

------------------------------------------------------------------------

## 17. Future enhancements

Potential features for later versions:

-   Admin dashboard for viewing and managing bookings.
-   Search, filters, and booking reports.
-   Customer login and booking history.
-   Technician profiles and login.
-   Technician assignment and availability.
-   Automated appointment reminders.
-   Online payments.
-   Service pricing and quotation management.
-   Customer feedback and ratings.
-   Booking status updates through WhatsApp.
-   Multiple service locations and branches.

These features should be added only when the manual workflow becomes
difficult to manage.

------------------------------------------------------------------------

## 18. Decisions to finalize before development

The following business details still need confirmation:

-   Final business/website name and domain.
-   Logo, colors, and preferred visual style.
-   Final service categories and specific-service lists.
-   Serviceable towns and areas.
-   Business phone and WhatsApp contact number.
-   Business operating hours.
-   Preferred appointment time slots.
-   Company notification recipient.
-   Website hosting provider and frontend framework.
-   Whether the existing regular WhatsApp number should be
    migrated/onboarded for API use or a separate number should be used.

------------------------------------------------------------------------

## 19. MVP summary

The first release is a **company-managed service booking website**.

It consists of: - A public website with Home, Services, Booking, and
Contact pages. - A custom-designed booking form. - Google Apps Script as
the backend. - Google Sheets as the booking store. - Manual company
follow-up and technician assignment. - Optional official WhatsApp
notifications after API onboarding and customer consent.

This approach keeps the first version lightweight, avoids building a
full management platform too early, and leaves room to add a dashboard,
technician workflows, and payments when the business is ready.
