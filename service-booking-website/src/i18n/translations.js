/**
 * Complete English ('en') and Tamil ('ta') translations for V4U.
 *
 * IMPORTANT: Canonical option values submitted to the Google Apps Script backend
 * (serviceCategory, specificService, area, preferredTime) stay in English so
 * backend validation (Config.gs / Validation.gs) continues to pass without changes.
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'EN', nativeName: 'English', ariaLabel: 'Switch language to English' },
  { code: 'ta', label: 'தமிழ்', nativeName: 'தமிழ்', ariaLabel: 'மொழியைத் தமிழாக மாற்றவும்' },
];

export const translations = {
  en: {
    meta: {
      title: 'V4U Ambai — Electrician, Plumber & AC Repair Services',
      description:
        'Book trusted electrician, plumber, AC service, bike, car & carpenter repairs in Ambai (Ambasamudram) and nearby towns. No upfront payment needed.',
    },
    seo: {
      home: {
        title: 'V4U Ambai — Electrician, Plumber & AC Repair Services',
        description:
          'Book trusted electrician, plumber, AC service, bike, car & carpenter repairs in Ambai (Ambasamudram) and nearby towns. No upfront payment needed.',
        keywords:
          'Ambai electrician, Ambai plumber, Ambai AC service, Ambai bike repair, Ambai car service, Ambai carpenter, electrician in Ambasamudram, plumber in Ambasamudram, AC service Ambasamudram, Kallidaikurichi, Vickramasingapuram, Cheranmahadevi, Papanasam',
      },
      services: {
        title: 'Repair Services in Ambai — AC, Plumbing & More | V4U',
        description:
          'Explore V4U services in Ambai (Ambasamudram): electrical, plumbing, AC service, two-wheeler, four-wheeler, and carpentry. Book online in minutes.',
        keywords:
          'Ambai electrical service, Ambai plumbing service, Ambai AC repair, Ambai two wheeler service, Ambai four wheeler service, Ambai carpentry, Ambasamudram repair services',
      },
      booking: {
        title: 'Book Electrician, Plumber or AC Service in Ambai | V4U',
        description:
          'Book home or vehicle repair online in Ambai (Ambasamudram) and nearby towns. No account or upfront payment — our team confirms by phone.',
        keywords:
          'book electrician Ambai, book plumber Ambasamudram, AC service booking Ambai, mechanic booking Ambasamudram, V4U booking',
      },
      contact: {
        title: 'Contact V4U Ambai — Electrician, Plumber & AC Support',
        description:
          'Call or WhatsApp V4U Ambai (+91 8778288426) for electrical, plumbing, AC, bike, car & carpentry bookings across Ambasamudram & nearby towns.',
        keywords:
          'V4U Ambai phone number, Ambai electrician contact, Ambasamudram plumber contact, AC repair Ambai contact',
      },
      privacy: {
        title: 'Privacy Notice | V4U Ambai Service Booking',
        description:
          'Read how V4U Ambai collects, protects, and uses your contact details solely to confirm and complete your home or vehicle repair booking request.',
        keywords: 'V4U Ambai privacy notice, V4U Ambasamudram privacy',
      },
      notFound: {
        title: 'Page Not Found | V4U Ambai',
        description:
          'The page you requested could not be found. Browse V4U electrician, plumber, AC, and vehicle repair services in Ambai (Ambasamudram).',
        keywords: 'V4U Ambai, Ambasamudram repair services',
      },
    },
    brand: {
      tagline: 'We are here for you',
      homeAriaLabel: '{brand} Home',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      booking: 'Book Service',
      contact: 'Contact',
      mainAria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      bookCta: 'Book a Service',
      languageGroupAria: 'Language selector',
    },
    footer: {
      description:
        'Company-managed local home and vehicle repair services. Submit a request online and our team will confirm your appointment and assign a suitable technician.',
      navigationHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Contact',
      home: 'Home',
      services: 'Services',
      booking: 'Book a Service',
      contact: 'Contact',
      privacy: 'Privacy Notice',
      phonePending: 'Phone: To be confirmed',
      emailPending: 'Email: To be confirmed',
      hoursLabel: 'Hours: {hours}',
      toBeConfirmed: 'To be confirmed',
      copyright: '© {year} {brand}. All rights reserved.',
    },
    home: {
      heroBadge: 'Local service for Ambasamudram & surrounding areas',
      heroHeadlinePart1: 'Ambasamudram & Nearby People,',
      heroHeadlineHighlight: 'Don’t Worry!',
      heroHeadlinePart2: 'We’re Here for You.',
      heroHeadline: 'Ambasamudram & Nearby People, Don’t Worry! We’re Here for You.',
      heroSubheadline:
        'Whatever home or vehicle repair you need — plumbing, electrical, AC, bike, car, or carpentry — book in under a minute. Our team confirms your request and sends a trusted local technician.',
      exploreServices: 'Explore Services',
      trustNoAccount: 'No account required',
      trustNoPayment: 'No upfront online payment',
      trustConfirmed: 'Confirmed by our team',
      showcaseAria: 'Featured service categories',
      showcaseTeamAlt: 'V4U local repair technician team',
      quickPanelAria: 'Quick service selection',
      quickPanelTitle: 'Quick Book a Service',
      quickPanelTag: '{count} Categories',
      quickPanelHint: 'Not sure which option fits?',
      quickPanelLink: 'Open full form →',
      servicesEyebrow: 'Services we arrange',
      servicesTitle: 'Everything your home & vehicle need',
      servicesSubtitle:
        'Select a category below to start your booking with that service preselected.',
      howEyebrow: 'How it works',
      howTitle: 'Simple from request to completion',
      howSubtitle:
        'Our coordinator handles the follow-up and assigns the right technician for every booking.',
      howSteps: [
        {
          step: '01',
          title: 'Choose a service',
          description:
            'Pick the category you need — home repairs, AC servicing, or two- and four-wheeler maintenance.',
        },
        {
          step: '02',
          title: 'Submit the request',
          description:
            'Share your contact details, address, and a brief description of the issue. No login required.',
        },
        {
          step: '03',
          title: 'We call to confirm',
          description:
            'Our coordinator contacts you directly to confirm the job details, date, and time slot.',
        },
        {
          step: '04',
          title: 'Technician visits',
          description:
            'We assign a suitable technician and coordinate the visit until your service is completed.',
        },
      ],
      whyEyebrow: 'Why choose {brand}',
      whyTitle: 'Reliable, straightforward service',
      whySubtitle:
        'Built for quick local assistance without complicated apps or guesswork.',
      whyItems: [
        {
          title: 'Company-managed coordination',
          description:
            'You speak directly with our team — we handle confirmation, scheduling, and technician assignment.',
        },
        {
          title: 'No account needed',
          description:
            'Skip passwords and app downloads. Submit your request in under a minute from mobile or desktop.',
        },
        {
          title: 'Clear human follow-up',
          description:
            'Every request gets a unique booking ID and a confirmation call before anyone visits your home.',
        },
        {
          title: 'Home & vehicle under one roof',
          description:
            'Plumbing, electrical, AC, carpentry, bike, and car services coordinated through one simple website.',
        },
      ],
      areasEyebrow: 'Service coverage',
      areasTitle: 'Serving Ambai (Ambasamudram) & nearby towns',
      areasSubtitle:
        'Trusted electrician, plumber, AC service, two-wheeler, four-wheeler, and carpentry help across Ambai and surrounding areas. Don’t see your locality? Choose “Other locality” on the booking form.',
      ctaTitle: 'Need a repair or service soon?',
      ctaDescription:
        'Submit your request online and receive a booking reference ID once saved. Our team will reach out to confirm your slot.',
      faqEyebrow: 'Common questions',
      faqTitle: 'Quick answers before you book',
      faqSubtitle:
        'Everything Ambasamudram and nearby residents usually ask about our repair booking process.',
      faqs: [
        {
          question: 'Which areas around Ambai (Ambasamudram) do you cover?',
          answer:
            'We regularly serve Ambai (Ambasamudram), Kallidaikurichi, Vickramasingapuram, Cheranmahadevi, and Papanasam. If your locality is nearby and not listed, choose “Other locality” on the booking form and our coordinator will confirm availability.',
        },
        {
          question: 'Can I book an electrician, plumber, or AC technician in Ambai?',
          answer:
            'Yes. V4U arranges trusted electricians (fans, switches, wiring, power issues), plumbers (tap leaks, pipe repairs, drainage, water tanks), AC service technicians, two-wheeler and four-wheeler mechanics, and carpenters across Ambai and Ambasamudram.',
        },
        {
          question: 'Do I need to create an account or pay online upfront?',
          answer:
            'No. There is no account login, app download, or upfront online payment required. Just submit the short booking form and our team will call to confirm the details.',
        },
        {
          question: 'How soon will your team contact me after booking?',
          answer:
            'Requests can be submitted anytime online. Our team calls you during business hours (Mon–Sun, 9:00 AM – 9:00 PM) to confirm your issue, address, and preferred visit time.',
        },
      ],
    },
    servicesPage: {
      eyebrow: 'All services',
      title: 'Home & vehicle repair services in Ambai',
      subtitle:
        'Browse electrician, plumber, AC service, two-wheeler, four-wheeler, and carpentry repairs we arrange across Ambai (Ambasamudram), Kallidaikurichi, Vickramasingapuram, Cheranmahadevi, and Papanasam.',
      notListedTitle: 'Need something not listed here?',
      notListedDesc:
        'Pick the closest category and choose “Other” in the specific service dropdown to describe what you need.',
      notListedCta: 'Go to Booking Form',
    },
    serviceCard: {
      servicesCount: '{count} services',
      exampleAria: 'Example {category} services',
      moreCount: '+{count} more',
      bookCta: 'Book {category}',
    },
    bookingPage: {
      eyebrow: 'Service request',
      title: 'Book a Service',
      subtitle:
        'Fill out the short form below. No account is required — our team will call you to confirm the details and assign a technician.',
      sidebarAria: 'Booking information',
      nextTitle: 'What happens next?',
      nextSteps: [
        'Your request is saved and assigned a unique booking reference ID.',
        'Our coordinator calls you to confirm the issue, address, and timing.',
        'We assign a suitable technician and coordinate the visit.',
      ],
      privacyTitle: 'Your details stay private',
      privacyText:
        'Your name, mobile number, and address are used only to confirm and fulfill this service request. Technician contact numbers are coordinated directly by our team.',
      helpTitle: 'Need help booking?',
      helpText: 'Call our team directly during business hours.',
      callCta: 'Call {phone}',
    },
    form: {
      optional: 'Optional',
      backendWarningTitle: 'Backend Setup Pending (Phase 2)',
      backendWarningBodyPrefix: 'The Google Apps Script endpoint (',
      backendWarningBodySuffix:
        ') is not connected yet. You can test all form fields and validation, and bookings will save once the backend URL is configured.',
      errorNotConfiguredTitle: 'Booking endpoint not configured',
      errorGenericTitle: 'Could not submit your request',
      honeypotLabel: 'Leave this field blank',
      section1Title: '1. Your Contact Details',
      customerNameLabel: 'Customer name',
      customerNamePlaceholder: 'e.g. Arun Kumar',
      mobileLabel: 'Mobile number',
      mobileHint: 'Number our team can call to confirm your booking.',
      mobilePlaceholder: 'e.g. 9876543210',
      section2Title: '2. Service Details',
      categoryLabel: 'Service category',
      categoryPlaceholder: 'Select a category',
      specificLabel: 'Specific service',
      specificHintNoCategory: 'Choose a service category first.',
      specificPlaceholder: 'Select a specific service',
      specificPlaceholderNoCategory: 'Select category first',
      customServiceLabel: 'Describe the service needed',
      customServicePlaceholder: 'e.g. Geyser wiring check',
      problemLabel: 'Problem description',
      problemPlaceholder:
        'Briefly describe the issue (e.g. water is leaking from the kitchen tap).',
      section3Title: '3. Location & Preferred Time',
      areaLabel: 'Area / town',
      areaPlaceholder: 'Select your area / town',
      customAreaLabel: 'Enter your locality',
      customAreaPlaceholder: 'Town, village, or locality name',
      addressLabel: 'Complete address',
      addressPlaceholder: 'Door number, street name, landmark, and area',
      dateLabel: 'Preferred date',
      timeLabel: 'Preferred time',
      timeAnyOption: 'Any convenient time',
      whatsappConsentText:
        'I agree to receive WhatsApp messages about this service request.',
      whatsappConsentSub:
        'Optional. We only send WhatsApp booking confirmations when this box is checked and WhatsApp messaging is enabled.',
      submitting: 'Submitting Request...',
      submit: 'Submit Booking Request',
      submitNotePrefix: 'By submitting, you agree to our',
      submitNoteLink: 'Privacy Notice',
      submitNoteSuffix: '. No account or payment is required to request a service.',
      validation: {
        nameRequired: 'Please enter your name.',
        nameMax: 'Name must be {max} characters or fewer.',
        mobileRequired: 'Please enter your mobile number.',
        mobileInvalid: 'Please enter a valid 10-digit Indian mobile number.',
        categoryRequired: 'Please select a service category.',
        specificRequired: 'Please select a specific service.',
        customServiceRequired: 'Please describe the service you need.',
        customServiceMax: 'Please keep this within {max} characters.',
        areaRequired: 'Please select your area or town.',
        customAreaRequired: 'Please enter your town or locality.',
        customAreaMax: 'Locality must be {max} characters or fewer.',
        addressRequired: 'Please provide the complete service address.',
        addressMax: 'Address must be {max} characters or fewer.',
        problemRequired: 'Please describe the issue briefly.',
        problemMax: 'Description must be {max} characters or fewer.',
        datePast: 'Preferred date cannot be in the past.',
        whatsappRequired:
          'Please confirm consent to receive booking updates on WhatsApp.',
      },
      apiErrors: {
        notConfigured:
          'The booking backend endpoint is not configured yet. Please add VITE_APPS_SCRIPT_URL to your environment after deploying Google Apps Script (Phase 2).',
        network:
          'We could not reach the booking server. Please check your internet connection and try again.',
        http: 'We could not submit your request. Please try again.',
        invalidJson:
          'Received an unexpected response from the server. Please try again shortly.',
        defaultSuccess:
          'Your service request has been received successfully. Our team will contact you shortly to confirm the details.',
      },
      success: {
        title: 'Service Request Received',
        idLabel: 'Booking Reference ID',
        copyAria: 'Copy booking reference ID',
        copy: 'Copy',
        copied: 'Copied',
        customer: 'Customer',
        mobile: 'Mobile',
        service: 'Service',
        area: 'Area',
        date: 'Preferred date',
        time: 'Preferred time',
        whatsapp: 'WhatsApp updates',
        whatsappYes: 'Opted in',
        whatsappNo: 'Not requested',
        whatsappConfirmPrompt:
          'Your booking details are ready. Confirm your booking through WhatsApp.',
        whatsappConfirmCta: 'Confirm via WhatsApp',
        whatsappMessageHeader: 'Hello V4U, please confirm my booking:',
        whatsappMessageLabels: {
          bookingId: 'Booking ID',
          name: 'Name',
          mobile: 'Mobile',
          category: 'Category',
          service: 'Service',
          area: 'Area',
          address: 'Address',
          problem: 'Problem',
          date: 'Preferred Date',
          time: 'Preferred Time',
          updates: 'WhatsApp Updates',
          notSpecified: 'Any / Not specified',
          yes: 'Yes',
          no: 'No',
        },
        bookAnother: 'Book Another Service',
        backHome: 'Back to Home',
      },
    },
    contactPage: {
      eyebrow: 'Contact us',
      title: 'Get in touch with {brand}',
      subtitle:
        'All service bookings, confirmations, and technician assignments are coordinated directly by our team.',
      pendingAlertTitle: 'Business details pending confirmation',
      pendingAlertPrefix:
        'Update confirmed phone, WhatsApp, email, address, and business hours in',
      pendingAlertSuffix: 'before launching.',
      phoneTitle: 'Phone',
      phonePending: 'To be confirmed before launch',
      phoneDesc: 'Call our coordinator for booking follow-ups or general enquiries.',
      whatsappTitle: 'WhatsApp',
      whatsappCta: 'Chat on WhatsApp',
      whatsappPending: 'WhatsApp contact not configured yet',
      whatsappDesc:
        'Automated booking acknowledgements are sent only with your consent once the WhatsApp Business API is active.',
      hoursTitle: 'Business hours',
      hoursPending: 'To be confirmed before launch',
      hoursDesc:
        'Online booking requests can be submitted anytime; our team responds during working hours.',
      emailTitle: 'Email',
      emailPending: 'To be confirmed before launch',
      emailDesc: 'Reach out for feedback, privacy requests, or data deletion.',
      addressTitle: 'Address & service areas',
      addressPending: 'Business address to be confirmed before launch',
      areasNotePrefix: 'Starter service areas (configurable in',
      areasNoteSuffix: '):',
      ctaTitle: 'Ready to request a service?',
      ctaDesc:
        'Use the booking form so our coordinator receives all details needed to arrange the right technician.',
      ctaButton: 'Book a Service',
      addressValue: 'Main Road, Ambasamudram, Tamil Nadu',
      businessHoursValue: 'Mon–Sun, 9:00 AM – 9:00 PM',
    },
    privacyPage: {
      back: 'Back',
      backToBooking: 'Go to Booking Form',
      eyebrow: 'Privacy Notice',
      title: 'How we handle your booking information',
      subtitle:
        'We collect only the information needed to confirm, coordinate, and complete your service request.',
      s1Title: '1. Information we collect',
      s1Intro: 'When you submit a service request on {brand}, we collect:',
      s1Items: [
        'Your name and mobile number.',
        'Selected service category, specific service, and problem description.',
        'Area/town and complete service address.',
        'Optional preferred date and time slot.',
        'Your WhatsApp notification consent choice.',
      ],
      s2Title: '2. How we use your details',
      s2Intro: 'Your information is used strictly to:',
      s2Items: [
        'Record your booking request and issue a unique booking ID.',
        'Contact you to confirm appointment details and scheduling.',
        'Assign a suitable technician and coordinate the service visit.',
        'Send booking acknowledgement messages on WhatsApp only if you explicitly opt in.',
      ],
      s3Title: '3. Data storage and access',
      s3Text:
        'Booking submissions are stored securely in a private company Google Sheet accessible only to authorized coordinators. We do not publish customer booking records publicly and do not expose technician personal phone numbers on the website.',
      s4Title: '4. WhatsApp communications',
      s4Text:
        'WhatsApp booking messages are optional. We send them only when you check the consent box on the booking form. You may ask our team to stop sending WhatsApp updates at any time.',
      s5Title: '5. Retention and deletion',
      s5Prefix:
        'We retain booking records only as long as needed for service fulfillment, support, and internal record keeping. To request correction or deletion of your booking details, please reach out via our ',
      s5Link: 'Contact page',
      s5Suffix: '.',
    },
    otherServiceLabel: 'Other',
    otherAreaLabel: 'Other locality',
    categories: {
      plumbing: {
        name: 'Plumbing',
        shortName: 'Plumbing',
        description:
          'Leak fixes, fixture repairs, drainage clearing, and water tank work for homes and small offices.',
        services: {
          'Tap repair': 'Tap repair',
          'Pipe leakage': 'Pipe leakage',
          'Washbasin repair': 'Washbasin repair',
          'Toilet repair': 'Toilet repair',
          'Water tank work': 'Water tank work',
          'Drainage blockage': 'Drainage blockage',
        },
      },
      electrical: {
        name: 'Electrical',
        shortName: 'Electrical',
        description:
          'Safe installation and troubleshooting for switches, wiring, fans, lighting, and household power issues.',
        services: {
          'Fan installation': 'Fan installation',
          'Switch/socket repair': 'Switch/socket repair',
          'Wiring issue': 'Wiring issue',
          'Light installation': 'Light installation',
          'Power issue': 'Power issue',
        },
      },
      'ac-service': {
        name: 'AC Service',
        shortName: 'AC Service',
        description:
          'Routine cleaning, new unit installation, shifting, gas inspection, and cooling diagnostics.',
        services: {
          'General service': 'General service',
          Installation: 'Installation',
          Uninstallation: 'Uninstallation',
          'Gas-related inspection': 'Gas-related inspection',
          'Cooling issue': 'Cooling issue',
        },
      },
      'two-wheeler': {
        name: 'Two-Wheeler',
        shortName: 'Two-Wheeler',
        description:
          'Convenient maintenance and breakdown support for bikes and scooters right at your location.',
        services: {
          'General service': 'General service',
          'Starting problem': 'Starting problem',
          'Brake issue': 'Brake issue',
          'Tyre/puncture': 'Tyre/puncture',
          'Battery issue': 'Battery issue',
        },
      },
      'four-wheeler': {
        name: 'Four-Wheeler',
        shortName: 'Four-Wheeler',
        description:
          'Essential car servicing, battery support, brake checks, AC troubleshooting, and starting help.',
        services: {
          'General service': 'General service',
          'Battery issue': 'Battery issue',
          'Brake inspection': 'Brake inspection',
          'AC issue': 'AC issue',
          'Starting problem': 'Starting problem',
        },
      },
      carpentry: {
        name: 'Carpentry',
        shortName: 'Carpentry',
        description:
          'Door alignment, furniture fixes, wall-mounted shelving, and reliable lock or hinge replacements.',
        services: {
          'Door repair': 'Door repair',
          'Furniture repair': 'Furniture repair',
          'Shelf installation': 'Shelf installation',
          'Lock/hinge work': 'Lock/hinge work',
        },
      },
    },
    areas: {
      Ambasamudram: 'Ambasamudram',
      Kallidaikurichi: 'Kallidaikurichi',
      Vickramasingapuram: 'Vickramasingapuram',
      Cheranmahadevi: 'Cheranmahadevi',
      Papanasam: 'Papanasam',
    },
    timeSlots: {
      Morning: 'Morning (9:00 AM – 12:00 PM)',
      Afternoon: 'Afternoon (12:00 PM – 4:00 PM)',
      Evening: 'Evening (4:00 PM – 7:00 PM)',
    },
  },

  ta: {
    meta: {
      title: 'V4U அம்பை — அம்பாசமுத்திரம் மின் பணி, குழாய், ஏசி & வாகனச் சேவைகள்',
      description:
        'அம்பை (அம்பாசமுத்திரம்), கல்லிடைக்குறிச்சி, விக்ரமசிங்கபுரம், சேரன்மகாதேவி மற்றும் பாபநாசம் பகுதிகளுக்கான நம்பகமான எலக்ட்ரீஷியன், பிளம்பர், ஏசி, பைக், கார் மற்றும் தச்சு சேவைகள்.',
    },
    seo: {
      home: {
        title: 'V4U அம்பை — அம்பாசமுத்திரம் மின் பணி, குழாய், ஏசி & வாகனச் சேவைகள்',
        description:
          'அம்பை (அம்பாசமுத்திரம்), கல்லிடைக்குறிச்சி, விக்ரமசிங்கபுரம், சேரன்மகாதேவி மற்றும் பாபநாசம் பகுதிகளில் எலக்ட்ரீஷியன், பிளம்பர், ஏசி சேவை, இருசக்கர & நான்கு சக்கர வாகனம் மற்றும் தச்சு வேலைகள்.',
        keywords:
          'அம்பை எலக்ட்ரீஷியன், அம்பை பிளம்பர், அம்பை ஏசி சேவை, அம்பாசமுத்திரம் மின் பணி, அம்பாசமுத்திரம் குழாய் பழுதுபார்ப்பு, Ambai electrician, Ambasamudram plumber, V4U அம்பை',
      },
      services: {
        title: 'அம்பை எலக்ட்ரீஷியன், பிளம்பர், ஏசி, வாகனம் & தச்சு சேவைகள் | V4U',
        description:
          'அம்பை (அம்பாசமுத்திரம்) பகுதியில் V4U வழங்கும் மின் பணி, குழாய் பழுதுபார்ப்பு, ஏசி சேவை, பைக்/கார் சர்வீஸ் மற்றும் தச்சு வேலைகளைப் பாருங்கள்.',
        keywords:
          'அம்பை மின் பணி, அம்பை குழாய் பணி, அம்பை ஏசி சர்வீஸ், அம்பை பைக் மெக்கானிக், அம்பை கார் சர்வீஸ், அம்பை தச்சு வேலை',
      },
      booking: {
        title: 'அம்பையில் ஆன்லைன் சேவை முன்பதிவு | V4U',
        description:
          'கணக்கு அல்லது முன்பணம் இல்லாமல் அம்பை (அம்பாசமுத்திரம்) பகுதியில் எலக்ட்ரீஷியன், பிளம்பர், ஏசி அல்லது மெக்கானிக் சேவையை முன்பதிவு செய்யுங்கள்.',
        keywords:
          'அம்பை சேவை முன்பதிவு, அம்பாசமுத்திரம் எலக்ட்ரீஷியன் முன்பதிவு, V4U முன்பதிவு',
      },
      contact: {
        title: 'தொடர்புக்கு — V4U அம்பை (அம்பாசமுத்திரம்) சேவை மையம்',
        description:
          'அம்பை (அம்பாசமுத்திரம்), கல்லிடைக்குறிச்சி, விக்ரமசிங்கபுரம், சேரன்மகாதேவி மற்றும் பாபநாசம் பகுதிகளில் சேவைகளுக்கு V4U ஐ அழைக்கவும் (+91 8778288426).',
        keywords:
          'V4U அம்பை தொலைபேசி எண், அம்பை எலக்ட்ரீஷியன் தொடர்பு, அம்பாசமுத்திரம் பிளம்பர் தொடர்பு',
      },
      privacy: {
        title: 'தனியுரிமை அறிவிப்பு | V4U அம்பை',
        description:
          'உங்கள் சேவைக் கோரிக்கையை உறுதிப்படுத்தவும் நிறைவேற்றவும் V4U உங்கள் தொடர்பு விவரங்களை எவ்வாறு பாதுகாப்பாகப் பயன்படுத்துகிறது என்பதை அறியுங்கள்.',
        keywords: 'V4U அம்பை தனியுரிமை அறிவிப்பு',
      },
      notFound: {
        title: 'பக்கம் கிடைக்கவில்லை | V4U அம்பை',
        description:
          'நீங்கள் தேடிய பக்கம் கிடைக்கவில்லை. அம்பை (அம்பாசமுத்திரம்) V4U சேவைகளைப் பார்க்கவும்.',
        keywords: 'V4U அம்பை சேவைகள்',
      },
    },
    brand: {
      tagline: 'நாங்கள் உங்களுக்காக இருக்கிறோம்',
      homeAriaLabel: '{brand} முகப்பு',
    },
    nav: {
      home: 'முகப்பு',
      services: 'சேவைகள்',
      booking: 'முன்பதிவு',
      contact: 'தொடர்புக்கு',
      mainAria: 'முதன்மை வழிசெலுத்தல்',
      mobileAria: 'மொபைல் வழிசெலுத்தல்',
      openMenu: 'மெனுவைத் திறக்கவும்',
      closeMenu: 'மெனுவை மூடவும்',
      bookCta: 'சேவை முன்பதிவு',
      languageGroupAria: 'மொழி தேர்வு',
    },
    footer: {
      description:
        'நிறுவனம் நேரடியாக நிர்வகிக்கும் உள்ளூர் வீடு மற்றும் வாகனப் பழுதுபார்ப்பு சேவைகள். ஆன்லைனில் கோரிக்கை சமர்ப்பியுங்கள்; எங்கள் குழு உங்கள் நேரத்தை உறுதிப்படுத்தி தகுதியான தொழில்நுட்ப வல்லுநரை நியமிக்கும்.',
      navigationHeading: 'வழிசெலுத்தல்',
      servicesHeading: 'சேவைகள்',
      contactHeading: 'தொடர்புக்கு',
      home: 'முகப்பு',
      services: 'சேவைகள்',
      booking: 'சேவை முன்பதிவு',
      contact: 'தொடர்புக்கு',
      privacy: 'தனியுரிமை அறிவிப்பு',
      phonePending: 'தொலைபேசி: விரைவில் அறிவிக்கப்படும்',
      emailPending: 'மின்னஞ்சல்: விரைவில் அறிவிக்கப்படும்',
      hoursLabel: 'நேரம்: {hours}',
      toBeConfirmed: 'விரைவில் அறிவிக்கப்படும்',
      copyright: '© {year} {brand}. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    home: {
      heroBadge: 'அம்பாசமுத்திரம் & அருகிலுள்ள பகுதிகளுக்கான உள்ளூர் சேவை',
      heroHeadlinePart1: 'அம்பாசமுத்திரம் & சுற்றுவட்டார மக்களே,',
      heroHeadlineHighlight: 'கவலைப்படாதீங்க!',
      heroHeadlinePart2: 'நாங்கள் இருக்கிறோம்.',
      heroHeadline: 'அம்பாசமுத்திரம் & சுற்றுவட்டார மக்களே, கவலைப்படாதீங்க! நாங்கள் இருக்கிறோம்.',
      heroSubheadline:
        'குழாய், மின்சாரம், ஏசி, இருசக்கர & நான்கு சக்கர வாகனம் அல்லது தச்சு வேலை எதுவாக இருந்தாலும் ஒரு நிமிடத்தில் முன்பதிவு செய்யுங்கள். எங்கள் குழு உறுதிப்படுத்தி நம்பகமான தொழில்நுட்ப வல்லுநரை அனுப்பும்.',
      exploreServices: 'சேவைகளைப் பார்க்க',
      trustNoAccount: 'கணக்கு தேவையில்லை',
      trustNoPayment: 'முன்பணம் செலுத்தத் தேவையில்லை',
      trustConfirmed: 'எங்கள் குழுவால் உறுதிப்படுத்தப்படும்',
      showcaseAria: 'முக்கிய சேவை வகைகள்',
      showcaseTeamAlt: 'V4U உள்ளூர் தொழில்நுட்ப வல்லுநர் குழு',
      quickPanelAria: 'விரைவு சேவை தேர்வு',
      quickPanelTitle: 'விரைவு சேவை முன்பதிவு',
      quickPanelTag: '{count} வகைகள்',
      quickPanelHint: 'எந்தச் சேவை எனத் தெரியவில்லையா?',
      quickPanelLink: 'முழுப் படிவத்தைத் திற →',
      servicesEyebrow: 'நாங்கள் வழங்கும் சேவைகள்',
      servicesTitle: 'உங்கள் வீடு & வாகனத்திற்குத் தேவையான அனைத்தும்',
      servicesSubtitle:
        'அந்தச் சேவை முன்கூட்டியே தேர்ந்தெடுக்கப்பட்ட நிலையில் முன்பதிவைத் தொடங்க கீழே உள்ள வகையைத் தேர்ந்தெடுக்கவும்.',
      howEyebrow: 'இது எப்படிச் செயல்படுகிறது',
      howTitle: 'கோரிக்கை முதல் பணி முடியும் வரை எளிமையான முறை',
      howSubtitle:
        'ஒவ்வொரு முன்பதிவையும் எங்கள் ஒருங்கிணைப்பாளர் பின்தொடர்ந்து சரியான தொழில்நுட்ப வல்லுநரை நியமிப்பார்.',
      howSteps: [
        {
          step: '01',
          title: 'சேவையைத் தேர்ந்தெடுக்கவும்',
          description:
            'உங்களுக்குத் தேவையான வகையைத் தேர்ந்தெடுக்கவும் — வீட்டுப் பழுதுபார்ப்பு, ஏசி சேவை, அல்லது இருசக்கர மற்றும் நான்கு சக்கர வாகனப் பராமரிப்பு.',
        },
        {
          step: '02',
          title: 'கோரிக்கையைச் சமர்ப்பிக்கவும்',
          description:
            'உங்கள் தொடர்பு விவரங்கள், முகவரி மற்றும் பிரச்சினையின் சுருக்கமான விளக்கத்தைப் பகிரவும். உள்நுழைவு தேவையில்லை.',
        },
        {
          step: '03',
          title: 'உறுதிப்படுத்த அழைப்போம்',
          description:
            'பணி விவரங்கள், தேதி மற்றும் நேரத்தை உறுதிப்படுத்த எங்கள் ஒருங்கிணைப்பாளர் உங்களை நேரடியாகத் தொடர்புகொள்வார்.',
        },
        {
          step: '04',
          title: 'தொழில்நுட்ப வல்லுநர் வருகை',
          description:
            'தகுதியான தொழில்நுட்ப வல்லுநரை நியமித்து, உங்கள் பணி நிறைவடையும் வரை நாங்கள் ஒருங்கிணைப்போம்.',
        },
      ],
      whyEyebrow: 'ஏன் {brand} ஐத் தேர்ந்தெடுக்க வேண்டும்',
      whyTitle: 'நம்பகமான, நேரடியான சேவை',
      whySubtitle:
        'சிக்கலான செயலிகள் அல்லது குழப்பங்கள் இன்றி விரைவான உள்ளூர் உதவிக்காக உருவாக்கப்பட்டது.',
      whyItems: [
        {
          title: 'நிறுவனம் நிர்வகிக்கும் ஒருங்கிணைப்பு',
          description:
            'நீங்கள் எங்கள் குழுவிடம் நேரடியாகப் பேசலாம் — உறுதிப்படுத்தல், நேர ஒதுக்கீடு மற்றும் வல்லுநர் நியமனத்தை நாங்கள் கவனிக்கிறோம்.',
        },
        {
          title: 'கணக்கு தேவையில்லை',
          description:
            'கடவுச்சொற்கள் மற்றும் செயலி பதிவிறக்கம் தேவையில்லை. மொபைல் அல்லது கணினியில் ஒரு நிமிடத்தில் முன்பதிவு செய்யுங்கள்.',
        },
        {
          title: 'தெளிவான நேரடித் தொடர்பு',
          description:
            'ஒவ்வொரு கோரிக்கைக்கும் தனித்துவமான முன்பதிவு எண் வழங்கப்பட்டு, யாரும் உங்கள் வீட்டிற்கு வரும் முன் உறுதிப்படுத்தல் அழைப்பு செய்யப்படும்.',
        },
        {
          title: 'வீடு & வாகனம் ஒரே இடத்தில்',
          description:
            'குழாய், மின்சாரம், ஏசி, தச்சு, பைக் மற்றும் கார் சேவைகள் அனைத்தும் ஒரே எளிய இணையதளத்தில் ஒருங்கிணைக்கப்படுகின்றன.',
        },
      ],
      areasEyebrow: 'சேவைப் பகுதிகள்',
      areasTitle: 'அம்பை (அம்பாசமுத்திரம்) & அருகிலுள்ள பகுதிகளில் சேவை',
      areasSubtitle:
        'அம்பை மற்றும் சுற்றுவட்டாரப் பகுதிகளில் நம்பகமான எலக்ட்ரீஷியன், பிளம்பர், ஏசி சேவை, பைக், கார் மற்றும் தச்சு வேலைகள். உங்கள் பகுதி பட்டியலில் இல்லையெனில் “மற்ற பகுதி” என்பதைத் தேர்ந்தெடுக்கவும்.',
      ctaTitle: 'விரைவில் பழுதுபார்ப்பு அல்லது சேவை தேவையா?',
      ctaDescription:
        'ஆன்லைனில் உங்கள் கோரிக்கையைச் சமர்ப்பித்து முன்பதிவு எண்ணைப் பெறுங்கள். உங்கள் நேரத்தை உறுதிப்படுத்த எங்கள் குழு உங்களைத் தொடர்புகொள்ளும்.',
      faqEyebrow: 'பொதுவான கேள்விகள்',
      faqTitle: 'முன்பதிவு செய்வதற்கு முன் விரைவான பதில்கள்',
      faqSubtitle:
        'அம்பாசமுத்திரம் மற்றும் அருகிலுள்ள பகுதி மக்கள் பொதுவாகக் கேட்கும் கேள்விகளுக்கான பதில்கள்.',
      faqs: [
        {
          question: 'அம்பை (அம்பாசமுத்திரம்) சுற்றுவட்டாரத்தில் எந்தப் பகுதிகளில் சேவை வழங்குகிறீர்கள்?',
          answer:
            'அம்பை (அம்பாசமுத்திரம்), கல்லிடைக்குறிச்சி, விக்ரமசிங்கபுரம், சேரன்மகாதேவி மற்றும் பாபநாசம் பகுதிகளில் நாங்கள் சேவை வழங்குகிறோம். உங்கள் பகுதி பட்டியலில் இல்லையெனில் படிவத்தில் “மற்ற பகுதி” என்பதைத் தேர்ந்தெடுக்கவும்; எங்கள் குழு அழைத்து உறுதிப்படுத்தும்.',
        },
        {
          question: 'அம்பையில் எலக்ட்ரீஷியன், பிளம்பர் அல்லது ஏசி சேவையை முன்பதிவு செய்யலாமா?',
          answer:
            'ஆம். அம்பை மற்றும் அம்பாசமுத்திரம் பகுதிகளில் நம்பகமான எலக்ட்ரீஷியன் (மின்விசிறி, சுவிட்ச், வயரிங்), பிளம்பர் (குழாய் கசிவு, அடைப்பு நீக்கம், தண்ணீர் தொட்டி), ஏசி சேவை வல்லுநர், பைக்/கார் மெக்கானிக் மற்றும் தச்சு வல்லுநர்களை V4U ஏற்பாடு செய்கிறது.',
        },
        {
          question: 'கணக்கு தொடங்க வேண்டுமா அல்லது முன்பணம் செலுத்த வேண்டுமா?',
          answer:
            'தேவையில்லை. எந்தக் கணக்கு உள்நுழைவோ, செயலி பதிவிறக்கமோ, ஆன்லைன் முன்பணமோ தேவையில்லை. சுருக்கமான படிவத்தை மட்டும் சமர்ப்பியுங்கள்; எங்கள் குழு அழைத்து உறுதிப்படுத்தும்.',
        },
        {
          question: 'முன்பதிவுக்குப் பிறகு எவ்வளவு நேரத்தில் தொடர்புகொள்வீர்கள்?',
          answer:
            'ஆன்லைனில் எப்போது வேண்டுமானாலும் கோரிக்கை சமர்ப்பிக்கலாம். பணி நேரங்களில் (திங்கள்–ஞாயிறு, காலை 9:00 – இரவு 9:00) எங்கள் குழு உங்களை அழைத்து பிரச்சினை, முகவரி மற்றும் நேரத்தை உறுதிப்படுத்தும்.',
        },
      ],
    },
    servicesPage: {
      eyebrow: 'அனைத்து சேவைகளும்',
      title: 'அம்பை வீடு & வாகனப் பழுதுபார்ப்பு சேவைகள்',
      subtitle:
        'அம்பை (அம்பாசமுத்திரம்), கல்லிடைக்குறிச்சி, விக்ரமசிங்கபுரம், சேரன்மகாதேவி மற்றும் பாபநாசம் பகுதிகளில் எலக்ட்ரீஷியன், பிளம்பர், ஏசி சேவை, பைக்/கார் சர்வீஸ் மற்றும் தச்சு வேலைகளைப் பாருங்கள்.',
      notListedTitle: 'இங்கே பட்டியலிடப்படாத சேவை தேவையா?',
      notListedDesc:
        'அருகிலுள்ள வகையைத் தேர்ந்தெடுத்து, குறிப்பிட்ட சேவைப் பட்டியலில் “மற்றவை” என்பதைத் தேர்வுசெய்து உங்களுக்குத் தேவையானதை விவரிக்கவும்.',
      notListedCta: 'முன்பதிவுப் படிவத்திற்குச் செல்ல',
    },
    serviceCard: {
      servicesCount: '{count} சேவைகள்',
      exampleAria: '{category} சேவைகளின் எடுத்துக்காட்டுகள்',
      moreCount: '+{count} மேலும்',
      bookCta: '{category} முன்பதிவு',
    },
    bookingPage: {
      eyebrow: 'சேவைக் கோரிக்கை',
      title: 'சேவை முன்பதிவு',
      subtitle:
        'கீழே உள்ள சுருக்கமான படிவத்தைப் பூர்த்தி செய்யவும். கணக்கு தேவையில்லை — விவரங்களை உறுதிப்படுத்தி தொழில்நுட்ப வல்லுநரை நியமிக்க எங்கள் குழு உங்களை அழைக்கும்.',
      sidebarAria: 'முன்பதிவுத் தகவல்கள்',
      nextTitle: 'அடுத்து என்ன நடக்கும்?',
      nextSteps: [
        'உங்கள் கோரிக்கை சேமிக்கப்பட்டு தனித்துவமான முன்பதிவு குறிப்பு எண் வழங்கப்படும்.',
        'பிரச்சினை, முகவரி மற்றும் நேரத்தை உறுதிப்படுத்த எங்கள் ஒருங்கிணைப்பாளர் உங்களை அழைப்பார்.',
        'தகுதியான தொழில்நுட்ப வல்லுநரை நியமித்து வருகையை நாங்கள் ஒருங்கிணைப்போம்.',
      ],
      privacyTitle: 'உங்கள் விவரங்கள் பாதுகாப்பானவை',
      privacyText:
        'உங்கள் பெயர், மொபைல் எண் மற்றும் முகவரி இந்தச் சேவைக் கோரிக்கையை உறுதிப்படுத்தவும் நிறைவேற்றவும் மட்டுமே பயன்படுத்தப்படும். தொழில்நுட்ப வல்லுநர் தொடர்பு எண்கள் எங்கள் குழுவால் நேரடியாக ஒருங்கிணைக்கப்படும்.',
      helpTitle: 'முன்பதிவில் உதவி தேவையா?',
      helpText: 'பணி நேரங்களில் எங்கள் குழுவை நேரடியாக அழைக்கவும்.',
      callCta: '{phone} எண்ணில் அழைக்க',
    },
    form: {
      optional: 'விருப்பத்திற்குரியது',
      backendWarningTitle: 'பின்தள இணைப்பு நிலுவையில் உள்ளது (கட்டம் 2)',
      backendWarningBodyPrefix: 'Google Apps Script முகவரி (',
      backendWarningBodySuffix:
        ') இன்னும் இணைக்கப்படவில்லை. அனைத்துப் படிவப் புலங்களையும் சரிபார்ப்புகளையும் நீங்கள் சோதிக்கலாம்; பின்தள URL அமைக்கப்பட்டதும் முன்பதிவுகள் சேமிக்கப்படும்.',
      errorNotConfiguredTitle: 'முன்பதிவு சேவையகம் அமைக்கப்படவில்லை',
      errorGenericTitle: 'உங்கள் கோரிக்கையைச் சமர்ப்பிக்க முடியவில்லை',
      honeypotLabel: 'இந்தப் புலத்தைக் காலியாக விடவும்',
      section1Title: '1. உங்கள் தொடர்பு விவரங்கள்',
      customerNameLabel: 'வாடிக்கையாளர் பெயர்',
      customerNamePlaceholder: 'எ.கா. அருண் குமார்',
      mobileLabel: 'மொபைல் எண்',
      mobileHint: 'முன்பதிவை உறுதிப்படுத்த எங்கள் குழு அழைக்க வேண்டிய எண்.',
      mobilePlaceholder: 'எ.கா. 9876543210',
      section2Title: '2. சேவை விவரங்கள்',
      categoryLabel: 'சேவை வகை',
      categoryPlaceholder: 'ஒரு வகையைத் தேர்ந்தெடுக்கவும்',
      specificLabel: 'குறிப்பிட்ட சேவை',
      specificHintNoCategory: 'முதலில் சேவை வகையைத் தேர்ந்தெடுக்கவும்.',
      specificPlaceholder: 'குறிப்பிட்ட சேவையைத் தேர்ந்தெடுக்கவும்',
      specificPlaceholderNoCategory: 'முதலில் வகையைத் தேர்ந்தெடுக்கவும்',
      customServiceLabel: 'தேவையான சேவையை விவரிக்கவும்',
      customServicePlaceholder: 'எ.கா. கீசர் வயரிங் சரிபார்ப்பு',
      problemLabel: 'பிரச்சினையின் விளக்கம்',
      problemPlaceholder:
        'பிரச்சினையைச் சுருக்கமாக விவரிக்கவும் (எ.கா. சமையலறை குழாயில் தண்ணீர் கசிகிறது).',
      section3Title: '3. இடம் & விரும்பும் நேரம்',
      areaLabel: 'பகுதி / நகரம்',
      areaPlaceholder: 'உங்கள் பகுதி / நகரத்தைத் தேர்ந்தெடுக்கவும்',
      customAreaLabel: 'உங்கள் பகுதியின் பெயரை உள்ளிடவும்',
      customAreaPlaceholder: 'நகரம், கிராமம் அல்லது பகுதியின் பெயர்',
      addressLabel: 'முழு முகவரி',
      addressPlaceholder: 'கதவு எண், தெருப் பெயர், அடையாளம் மற்றும் பகுதி',
      dateLabel: 'விரும்பும் தேதி',
      timeLabel: 'விரும்பும் நேரம்',
      timeAnyOption: 'எந்த வசதியான நேரமும்',
      whatsappConsentText:
        'இந்தச் சேவைக் கோரிக்கை தொடர்பான WhatsApp செய்திகளைப் பெற நான் சம்மதிக்கிறேன்.',
      whatsappConsentSub:
        'விருப்பத்திற்குரியது. இந்தப் பெட்டி தேர்ந்தெடுக்கப்பட்டு WhatsApp சேவை இயக்கப்பட்டிருக்கும்போது மட்டுமே முன்பதிவு உறுதிப்படுத்தல் செய்திகளை அனுப்புவோம்.',
      submitting: 'கோரிக்கை சமர்ப்பிக்கப்படுகிறது...',
      submit: 'முன்பதிவுக் கோரிக்கையைச் சமர்ப்பி',
      submitNotePrefix: 'சமர்ப்பிப்பதன் மூலம், எங்கள்',
      submitNoteLink: 'தனியுரிமை அறிவிப்பை',
      submitNoteSuffix: ' ஏற்கிறீர்கள். சேவை கோரக் கணக்கு அல்லது முன்பணம் தேவையில்லை.',
      validation: {
        nameRequired: 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',
        nameMax: 'பெயர் {max} எழுத்துகளுக்குள் இருக்க வேண்டும்.',
        mobileRequired: 'தயவுசெய்து உங்கள் மொபைல் எண்ணை உள்ளிடவும்.',
        mobileInvalid: 'சரியான 10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.',
        categoryRequired: 'தயவுசெய்து சேவை வகையைத் தேர்ந்தெடுக்கவும்.',
        specificRequired: 'தயவுசெய்து குறிப்பிட்ட சேவையைத் தேர்ந்தெடுக்கவும்.',
        customServiceRequired: 'உங்களுக்குத் தேவையான சேவையை விவரிக்கவும்.',
        customServiceMax: 'இதை {max} எழுத்துகளுக்குள் வைத்திருக்கவும்.',
        areaRequired: 'தயவுசெய்து உங்கள் பகுதி அல்லது நகரத்தைத் தேர்ந்தெடுக்கவும்.',
        customAreaRequired: 'தயவுசெய்து உங்கள் நகரம் அல்லது பகுதியை உள்ளிடவும்.',
        customAreaMax: 'பகுதியின் பெயர் {max} எழுத்துகளுக்குள் இருக்க வேண்டும்.',
        addressRequired: 'தயவுசெய்து முழு சேவை முகவரியை வழங்கவும்.',
        addressMax: 'முகவரி {max} எழுத்துகளுக்குள் இருக்க வேண்டும்.',
        problemRequired: 'தயவுசெய்து பிரச்சினையைச் சுருக்கமாக விவரிக்கவும்.',
        problemMax: 'விளக்கம் {max} எழுத்துகளுக்குள் இருக்க வேண்டும்.',
        datePast: 'விரும்பும் தேதி கடந்த காலத் தேதியாக இருக்கக்கூடாது.',
        whatsappRequired:
          'WhatsApp இல் முன்பதிவுத் தகவல்களைப் பெறச் சம்மதத்தை உறுதிப்படுத்தவும்.',
      },
      apiErrors: {
        notConfigured:
          'முன்பதிவு சேவையக முகவரி இன்னும் அமைக்கப்படவில்லை. Google Apps Script ஐ நிறுவிய பிறகு VITE_APPS_SCRIPT_URL ஐச் சேர்க்கவும் (கட்டம் 2).',
        network:
          'முன்பதிவுச் சேவையகத்தைத் தொடர்புகொள்ள முடியவில்லை. உங்கள் இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
        http: 'உங்கள் கோரிக்கையைச் சமர்ப்பிக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
        invalidJson:
          'சேவையகத்திலிருந்து எதிர்பாராத பதில் வந்தது. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.',
        defaultSuccess:
          'உங்கள் சேவைக் கோரிக்கை வெற்றிகரமாகப் பெறப்பட்டது. விவரங்களை உறுதிப்படுத்த எங்கள் குழு விரைவில் உங்களைத் தொடர்புகொள்ளும்.',
      },
      success: {
        title: 'சேவைக் கோரிக்கை பெறப்பட்டது',
        idLabel: 'முன்பதிவு குறிப்பு எண்',
        copyAria: 'முன்பதிவு குறிப்பு எண்ணை நகலெடுக்கவும்',
        copy: 'நகலெடு',
        copied: 'நகலெடுக்கப்பட்டது',
        customer: 'வாடிக்கையாளர்',
        mobile: 'மொபைல்',
        service: 'சேவை',
        area: 'பகுதி',
        date: 'விரும்பும் தேதி',
        time: 'விரும்பும் நேரம்',
        whatsapp: 'WhatsApp தகவல்கள்',
        whatsappYes: 'சம்மதிக்கப்பட்டது',
        whatsappNo: 'கோரப்படவில்லை',
        whatsappConfirmPrompt:
          'உங்கள் முன்பதிவு விவரங்கள் தயாராக உள்ளன. WhatsApp மூலம் உங்கள் முன்பதிவை உறுதிப்படுத்தவும்.',
        whatsappConfirmCta: 'WhatsApp மூலம் உறுதிப்படுத்து',
        whatsappMessageHeader: 'வணக்கம் V4U, எனது முன்பதிவை உறுதிப்படுத்தவும்:',
        whatsappMessageLabels: {
          bookingId: 'முன்பதிவு எண்',
          name: 'பெயர்',
          mobile: 'மொபைல்',
          category: 'சேவை வகை',
          service: 'குறிப்பிட்ட சேவை',
          area: 'பகுதி',
          address: 'முகவரி',
          problem: 'பிரச்சினை',
          date: 'விரும்பும் தேதி',
          time: 'விரும்பும் நேரம்',
          updates: 'WhatsApp தகவல்கள்',
          notSpecified: 'குறிப்பிடப்படவில்லை',
          yes: 'ஆம்',
          no: 'இல்லை',
        },
        bookAnother: 'மற்றொரு சேவை முன்பதிவு',
        backHome: 'முகப்பிற்குத் திரும்பு',
      },
    },
    contactPage: {
      eyebrow: 'தொடர்புக்கு',
      title: '{brand} உடன் தொடர்புகொள்ளுங்கள்',
      subtitle:
        'அனைத்துச் சேவை முன்பதிவுகள், உறுதிப்படுத்தல்கள் மற்றும் தொழில்நுட்ப வல்லுநர் நியமனங்கள் எங்கள் குழுவால் நேரடியாக ஒருங்கிணைக்கப்படுகின்றன.',
      pendingAlertTitle: 'வணிக விவரங்கள் உறுதிப்படுத்தல் நிலுவையில் உள்ளது',
      pendingAlertPrefix:
        'தொடங்கும் முன் உறுதிப்படுத்தப்பட்ட தொலைபேசி, WhatsApp, மின்னஞ்சல், முகவரி மற்றும் பணி நேரங்களை',
      pendingAlertSuffix: ' கோப்பில் புதுப்பிக்கவும்.',
      phoneTitle: 'தொலைபேசி',
      phonePending: 'தொடங்கும் முன் உறுதிப்படுத்தப்படும்',
      phoneDesc:
        'முன்பதிவு பின்தொடர்தல் அல்லது பொதுவான விசாரணைகளுக்கு எங்கள் ஒருங்கிணைப்பாளரை அழைக்கவும்.',
      whatsappTitle: 'WhatsApp',
      whatsappCta: 'WhatsApp இல் உரையாடு',
      whatsappPending: 'WhatsApp தொடர்பு இன்னும் அமைக்கப்படவில்லை',
      whatsappDesc:
        'WhatsApp Business API இயக்கப்பட்டவுடன், உங்கள் சம்மதத்துடன் மட்டுமே தானியங்கி முன்பதிவு உறுதிப்படுத்தல் செய்திகள் அனுப்பப்படும்.',
      hoursTitle: 'பணி நேரங்கள்',
      hoursPending: 'தொடங்கும் முன் உறுதிப்படுத்தப்படும்',
      hoursDesc:
        'ஆன்லைன் முன்பதிவுக் கோரிக்கைகளை எப்போது வேண்டுமானாலும் சமர்ப்பிக்கலாம்; பணி நேரங்களில் எங்கள் குழு பதிலளிக்கும்.',
      emailTitle: 'மின்னஞ்சல்',
      emailPending: 'தொடங்கும் முன் உறுதிப்படுத்தப்படும்',
      emailDesc: 'கருத்துகள், தனியுரிமைக் கோரிக்கைகள் அல்லது தரவு நீக்கத்திற்குத் தொடர்புகொள்ளவும்.',
      addressTitle: 'முகவரி & சேவைப் பகுதிகள்',
      addressPending: 'வணிக முகவரி தொடங்கும் முன் உறுதிப்படுத்தப்படும்',
      areasNotePrefix: 'தொடக்கச் சேவைப் பகுதிகள் (',
      areasNoteSuffix: ' கோப்பில் மாற்றலாம்):',
      ctaTitle: 'சேவை கோரத் தயாரா?',
      ctaDesc:
        'சரியான தொழில்நுட்ப வல்லுநரை ஏற்பாடு செய்யத் தேவையான அனைத்து விவரங்களையும் எங்கள் ஒருங்கிணைப்பாளர் பெற முன்பதிவுப் படிவத்தைப் பயன்படுத்தவும்.',
      ctaButton: 'சேவை முன்பதிவு',
      addressValue: 'மெயின் ரோடு, அம்பாசமுத்திரம், தமிழ்நாடு',
      businessHoursValue: 'திங்கள்–ஞாயிறு, காலை 9:00 – இரவு 9:00',
    },
    privacyPage: {
      back: 'பின் செல்ல',
      backToBooking: 'முன்பதிவுப் படிவத்திற்குச் செல்ல',
      eyebrow: 'தனியுரிமை அறிவிப்பு',
      title: 'உங்கள் முன்பதிவுத் தகவல்களை நாங்கள் எவ்வாறு கையாள்கிறோம்',
      subtitle:
        'உங்கள் சேவைக் கோரிக்கையை உறுதிப்படுத்தவும், ஒருங்கிணைக்கவும், நிறைவேற்றவும் தேவையான தகவல்களை மட்டுமே நாங்கள் சேகரிக்கிறோம்.',
      s1Title: '1. நாங்கள் சேகரிக்கும் தகவல்கள்',
      s1Intro: '{brand} இல் சேவைக் கோரிக்கையைச் சமர்ப்பிக்கும்போது நாங்கள் சேகரிப்பவை:',
      s1Items: [
        'உங்கள் பெயர் மற்றும் மொபைல் எண்.',
        'தேர்ந்தெடுக்கப்பட்ட சேவை வகை, குறிப்பிட்ட சேவை மற்றும் பிரச்சினையின் விளக்கம்.',
        'பகுதி/நகரம் மற்றும் முழு சேவை முகவரி.',
        'விருப்பத்திற்குரிய தேதி மற்றும் நேர ஒதுக்கீடு.',
        'உங்கள் WhatsApp அறிவிப்புச் சம்மதத் தேர்வு.',
      ],
      s2Title: '2. உங்கள் விவரங்களை எவ்வாறு பயன்படுத்துகிறோம்',
      s2Intro: 'உங்கள் தகவல்கள் கீழ்க்கண்ட நோக்கங்களுக்கு மட்டுமே பயன்படுத்தப்படுகின்றன:',
      s2Items: [
        'உங்கள் முன்பதிவுக் கோரிக்கையைப் பதிவு செய்து தனித்துவமான முன்பதிவு எண்ணை வழங்குதல்.',
        'நேரம் மற்றும் பணி விவரங்களை உறுதிப்படுத்த உங்களைத் தொடர்புகொள்ளுதல்.',
        'தகுதியான தொழில்நுட்ப வல்லுநரை நியமித்து சேவை வருகையை ஒருங்கிணைத்தல்.',
        'நீங்கள் வெளிப்படையாகச் சம்மதித்தால் மட்டுமே WhatsApp இல் முன்பதிவு உறுதிப்படுத்தல் செய்திகளை அனுப்புதல்.',
      ],
      s3Title: '3. தரவு சேமிப்பு மற்றும் அணுகல்',
      s3Text:
        'முன்பதிவு விவரங்கள் அங்கீகரிக்கப்பட்ட ஒருங்கிணைப்பாளர்களால் மட்டுமே அணுகக்கூடிய நிறுவனத்தின் தனிப்பட்ட Google Sheet இல் பாதுகாப்பாகச் சேமிக்கப்படுகின்றன. வாடிக்கையாளர் முன்பதிவுப் பதிவுகளை நாங்கள் பொதுவில் வெளியிடுவதில்லை; மேலும் தொழில்நுட்ப வல்லுநர்களின் தனிப்பட்ட தொலைபேசி எண்களை இணையதளத்தில் காண்பிப்பதில்லை.',
      s4Title: '4. WhatsApp தொடர்புகள்',
      s4Text:
        'WhatsApp முன்பதிவுச் செய்திகள் விருப்பத்திற்குரியவை. முன்பதிவுப் படிவத்தில் சம்மதப் பெட்டியைத் தேர்ந்தெடுக்கும்போது மட்டுமே அவற்றை அனுப்புவோம். எப்போது வேண்டுமானாலும் WhatsApp செய்திகளை நிறுத்தும்படி எங்கள் குழுவிடம் கேட்கலாம்.',
      s5Title: '5. தரவு வைத்திருப்பு மற்றும் நீக்கம்',
      s5Prefix:
        'சேவை நிறைவேற்றம், ஆதரவு மற்றும் உள் பதிவுப் பராமரிப்புக்குத் தேவையான காலம் மட்டுமே முன்பதிவுப் பதிவுகளை வைத்திருக்கிறோம். உங்கள் முன்பதிவு விவரங்களைத் திருத்த அல்லது நீக்கக் கோர, எங்கள் ',
      s5Link: 'தொடர்புக்குப் பக்கத்தின்',
      s5Suffix: ' மூலம் அணுகவும்.',
    },
    otherServiceLabel: 'மற்றவை',
    otherAreaLabel: 'மற்ற பகுதி',
    categories: {
      plumbing: {
        name: 'குழாய் பணி',
        shortName: 'குழாய் பணி',
        description:
          'வீடுகள் மற்றும் சிறிய அலுவலகங்களுக்கான நீர் கசிவு சரிசெய்தல், குழாய் பழுதுபார்ப்பு, வடிகால் அடைப்பு நீக்கம் மற்றும் தண்ணீர் தொட்டி பணிகள்.',
        services: {
          'Tap repair': 'குழாய் (Tap) பழுதுபார்ப்பு',
          'Pipe leakage': 'குழாய் நீர் கசிவு',
          'Washbasin repair': 'கை கழுவும் தொட்டி பழுதுபார்ப்பு',
          'Toilet repair': 'கழிப்பறை பழுதுபார்ப்பு',
          'Water tank work': 'தண்ணீர் தொட்டி பணி',
          'Drainage blockage': 'வடிகால் அடைப்பு நீக்கம்',
        },
      },
      electrical: {
        name: 'மின் பணி',
        shortName: 'மின் பணி',
        description:
          'சுவிட்சுகள், வயரிங், மின்விசிறிகள், விளக்குகள் மற்றும் வீட்டு மின்சாரப் பிரச்சினைகளுக்கான பாதுகாப்பான பொருத்துதல் மற்றும் பழுதுபார்ப்பு.',
        services: {
          'Fan installation': 'மின்விசிறி பொருத்துதல்',
          'Switch/socket repair': 'சுவிட்ச் / சாக்கெட் பழுதுபார்ப்பு',
          'Wiring issue': 'வயரிங் பிரச்சினை',
          'Light installation': 'விளக்கு பொருத்துதல்',
          'Power issue': 'மின்சாரப் பிரச்சினை',
        },
      },
      'ac-service': {
        name: 'ஏசி சேவை',
        shortName: 'ஏசி சேவை',
        description:
          'வழக்கமான சுத்தம் செய்தல், புதிய ஏசி பொருத்துதல், இடம் மாற்றுதல், கேஸ் பரிசோதனை மற்றும் குளிரூட்டும் பிரச்சினைகள் தீர்வு.',
        services: {
          'General service': 'பொதுவான சேவை',
          Installation: 'பொருத்துதல்',
          Uninstallation: 'அகற்றுதல்',
          'Gas-related inspection': 'கேஸ் தொடர்பான பரிசோதனை',
          'Cooling issue': 'குளிரூட்டும் பிரச்சினை',
        },
      },
      'two-wheeler': {
        name: 'இருசக்கர வாகனம்',
        shortName: 'இருசக்கர வாகனம்',
        description:
          'உங்கள் இடத்திலேயே பைக் மற்றும் ஸ்கூட்டர்களுக்கான வசதியான பராமரிப்பு மற்றும் பழுதுபார்ப்பு உதவி.',
        services: {
          'General service': 'பொதுவான சேவை',
          'Starting problem': 'ஸ்டார்டிங் பிரச்சினை',
          'Brake issue': 'பிரேக் பிரச்சினை',
          'Tyre/puncture': 'டயர் / பஞ்சர்',
          'Battery issue': 'பேட்டரி பிரச்சினை',
        },
      },
      'four-wheeler': {
        name: 'நான்கு சக்கர வாகனம்',
        shortName: 'நான்கு சக்கர வாகனம்',
        description:
          'கார் பராமரிப்பு, பேட்டரி உதவி, பிரேக் பரிசோதனை, ஏசி பழுதுபார்ப்பு மற்றும் ஸ்டார்டிங் உதவி.',
        services: {
          'General service': 'பொதுவான சேவை',
          'Battery issue': 'பேட்டரி பிரச்சினை',
          'Brake inspection': 'பிரேக் பரிசோதனை',
          'AC issue': 'ஏசி பிரச்சினை',
          'Starting problem': 'ஸ்டார்டிங் பிரச்சினை',
        },
      },
      carpentry: {
        name: 'தச்சு பணி',
        shortName: 'தச்சு பணி',
        description:
          'கதவு சரிசெய்தல், மரச்சாமான் பழுதுபார்ப்பு, சுவர் அலமாரி பொருத்துதல் மற்றும் பூட்டு அல்லது கீல் மாற்றுதல்.',
        services: {
          'Door repair': 'கதவு பழுதுபார்ப்பு',
          'Furniture repair': 'மரச்சாமான் பழுதுபார்ப்பு',
          'Shelf installation': 'அலமாரி பொருத்துதல்',
          'Lock/hinge work': 'பூட்டு / கீல் பணி',
        },
      },
    },
    areas: {
      Ambasamudram: 'அம்பாசமுத்திரம்',
      Kallidaikurichi: 'கல்லிடைக்குறிச்சி',
      Vickramasingapuram: 'விக்ரமசிங்கபுரம்',
      Cheranmahadevi: 'சேரன்மகாதேவி',
      Papanasam: 'பாபநாசம்',
    },
    timeSlots: {
      Morning: 'காலை (9:00 AM – 12:00 PM)',
      Afternoon: 'மதியம் (12:00 PM – 4:00 PM)',
      Evening: 'மாலை (4:00 PM – 7:00 PM)',
    },
  },
};

export function interpolate(template, params = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
  );
}
