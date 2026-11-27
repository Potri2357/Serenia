export type Locale = "en" | "ta" | "hi";

export const LOCALE_LABELS: Record<Locale, { name: string; native: string }> = {
  en: { name: "English", native: "EN" },
  ta: { name: "Tamil", native: "தமிழ்" },
  hi: { name: "Hindi", native: "हिन्दी" },
};

export interface Dictionary {
  nav: {
    sessions: string;
    about: string;
    courses: string;
    stories: string;
    journal: string;
    gallery: string;
    faq: string;
    contact: string;
    bookSession: string;
    admin: string;
  };
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: string[];
  };
  home: {
    sessionsTitle: string;
    sessionsSubtitle: string;
    viewAllSessions: string;
    supportsTitle: string;
    supportsSubtitle: string;
    supportsItems: { title: string; desc: string; href: string }[];
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    steps: { title: string; desc: string }[];
    breathTitle: string;
    breathSubtitle: string;
    breathStart: string;
    breathStop: string;
    breathPhases: { inhale: string; hold: string; exhale: string; ready: string };
    aboutTitle: string;
    aboutBody: string;
    aboutHighlights: string[];
    aboutCta: string;
    coursesTitle: string;
    coursesSubtitle: string;
    viewAllCourses: string;
    atmosphereTitle: string;
    atmosphereSubtitle: string;
    viewGallery: string;
    storiesTitle: string;
    storiesSubtitle: string;
    viewAllStories: string;
    packagesTitle: string;
    packagesSubtitle: string;
    packagesNote: string;
    faqTitle: string;
    viewAllFaq: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
  };
  booking: {
    title: string;
    subtitle: string;
    steps: [string, string, string, string, string];
    selectService: string;
    selectDateTime: string;
    yourDetails: string;
    reviewRequest: string;
    confirmed: string;
    nextAvailable: string;
    timezoneLabel: string;
    noSlots: string;
    continueBtn: string;
    backBtn: string;
    submitBtn: string;
    submittingBtn: string;
    consentLabel: string;
    disclaimerNotice: string;
    addToCalendar: string;
    whatsappShare: string;
    aftercareTitle: string;
    bookAnother: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    successTitle: string;
    successBody: string;
  };
  footer: {
    tagline: string;
    practice: string;
    learn: string;
    legal: string;
    disclaimer: string;
    rights: string;
  };
  common: {
    inPerson: string;
    distance: string;
    bothModes: string;
    minutes: string;
    bookNow: string;
    learnMore: string;
    readArticle: string;
    whatsappPrefill: string;
    whatsappFloatLabel: string;
    cookieText: string;
    cookieAccept: string;
    cookieDecline: string;
    prevSlide: string;
    nextSlide: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      sessions: "Sessions",
      about: "About",
      courses: "Courses",
      stories: "Stories",
      journal: "Journal",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact",
      bookSession: "Book a Session",
      admin: "Healer Portal",
    },
    hero: {
      title: "Calm your nervous system, restore your quiet balance.",
      subtitle:
        "Gentle, grounded Usui Reiki sessions in Chennai and worldwide via distance healing. A calm healing centre for stress relief, deeper sleep, and emotional clarity.",
      primaryCta: "Book a Session",
      secondaryCta: "Explore Sessions",
      trustItems: [
        "Usui Shiki Ryoho Lineage",
        "In-person in Adyar, Chennai",
        "Distance sessions across time zones",
        "Complementary & trauma-informed",
      ],
    },
    home: {
      sessionsTitle: "Healing Sessions",
      sessionsSubtitle:
        "Each session is tailored to where you are today—whether you join us in our sunlit Chennai room or from your own home.",
      viewAllSessions: "Compare all sessions",
      supportsTitle: "What Reiki gently supports",
      supportsSubtitle:
        "Clients visit Serenia during demanding seasons—when rest feels elusive or emotions feel heavy.",
      supportsItems: [
        {
          title: "Stress & Burnout",
          desc: "Downshift from chronic alertness into calm parasympathetic rest.",
          href: "/sessions/grounding-usui-reiki",
        },
        {
          title: "Deep Sleep & Rest",
          desc: "Quiet evening mental chatter with Reiki and resonant singing bowls.",
          href: "/sessions/deep-sleep-sound-reiki",
        },
        {
          title: "Distance Healing",
          desc: "Time-zone aware live sessions from your own bedroom or quiet corner.",
          href: "/sessions/distance-reiki-healing",
        },
        {
          title: "Emotional Transitions",
          desc: "Unhurried 90-minute space for grief, career shifts, or overwhelm.",
          href: "/sessions/emotional-clarity-alignment",
        },
      ],
      howItWorksTitle: "How a session unfolds",
      howItWorksSubtitle: "Unrushed, transparent, and deeply respectful of your pace.",
      steps: [
        {
          title: "Choose your space & time",
          desc: "Select an in-person visit in Chennai or a live distance session in your local time zone.",
        },
        {
          title: "Arrive & set an intention",
          desc: "We begin with a quiet 10-minute conversation over herbal tea or video to understand what you carry.",
        },
        {
          title: "Rest & receive",
          desc: "Fully clothed and supported by soft bolsters, you rest while gentle Reiki energy invites deep parasympathetic calm.",
        },
        {
          title: "Integrate gently",
          desc: "Close with grounded reflection and receive simple aftercare notes for hydration and rest.",
        },
      ],
      breathTitle: "Take a quiet minute before you book",
      breathSubtitle:
        "Follow a gentle 4-4-6 breathing rhythm to settle your shoulders before choosing your session.",
      breathStart: "Begin 1-minute breath",
      breathStop: "Pause",
      breathPhases: {
        ready: "Press begin when you are ready",
        inhale: "Breathe in slowly · 4s",
        hold: "Rest softly · 4s",
        exhale: "Let your shoulders drop · 6s",
      },
      aboutTitle: "Meet Dr. Merlet Mershisha",
      aboutBody:
        "Founded in 2026 in Chennai by Dr. Merlet Mershisha, Certified Usui Reiki Master Teacher. Serenia bridges traditional Japanese Reiki lineage with a calm, grounded understanding of stress and nervous-system rest.",
      aboutHighlights: [
        "Founded in 2026 · Chennai",
        "Usui Shiki Ryoho Master",
        "In-person & Distance Care",
      ],
      aboutCta: "Read Dr. Merlet's story",
      coursesTitle: "Learn Reiki in small cohorts",
      coursesSubtitle:
        "Intimate weekend trainings in Adyar, Chennai for self-healing and practitioner certification.",
      viewAllCourses: "Explore all courses",
      atmosphereTitle: "Inside the Adyar Healing Centre",
      atmosphereSubtitle:
        "Soft natural light, organic cotton linens, brass singing bowls, and 15-minute quiet buffers between every visit.",
      viewGallery: "Open gallery",
      storiesTitle: "Words from clients",
      storiesSubtitle: "Real reflections on sleep, stillness, and emotional ease.",
      viewAllStories: "Read more stories",
      packagesTitle: "Care plans & continuity",
      packagesSubtitle:
        "Deep rest often unfolds across three to five sessions. Multi-session packs are available on request during your visit.",
      packagesNote: "Online package checkout arrives in V2 — ask Dr. Merlet in your booking request.",
      faqTitle: "Common questions",
      viewAllFaq: "View all FAQs",
      newsletterTitle: "Quiet notes on rest & energy",
      newsletterSubtitle:
        "Two thoughtful essays a month on sleep hygiene, nervous-system calm, and upcoming Reiki circles. No spam, ever.",
      newsletterPlaceholder: "you@example.com",
      newsletterButton: "Subscribe",
      newsletterSuccess: "Thank you — you are on the quiet notes list.",
    },
    booking: {
      title: "Request a Reiki Session",
      subtitle:
        "Choose your session and preferred time. Dr. Merlet reviews and confirms every V1 request personally by email and WhatsApp.",
      steps: ["Service", "Date & Time", "Your Details", "Review", "Confirmed"],
      selectService: "Choose a session",
      selectDateTime: "Pick a date & time",
      yourDetails: "Your contact details",
      reviewRequest: "Review your booking request",
      confirmed: "Request received",
      nextAvailable: "Jump to next available slot",
      timezoneLabel: "Your time zone",
      noSlots: "No open slots on this date. Try another day or jump to the next available slot.",
      continueBtn: "Continue",
      backBtn: "Back",
      submitBtn: "Submit Booking Request",
      submittingBtn: "Sending request…",
      consentLabel:
        "I understand Reiki is a complementary wellness practice and not a substitute for medical diagnosis or treatment.",
      disclaimerNotice:
        "Payment is not collected online in V1. Once Dr. Merlet confirms your slot, you will receive UPI or card payment details by email.",
      addToCalendar: "Download Calendar (.ics)",
      whatsappShare: "Message Dr. Merlet on WhatsApp",
      aftercareTitle: "Before your session",
      bookAnother: "Book another session",
    },
    contact: {
      title: "Reach out gently",
      subtitle:
        "Questions about distance Reiki, first-time jitters, or upcoming Level I & II classes? Write to us anytime.",
      nameLabel: "Full name",
      emailLabel: "Email address",
      phoneLabel: "WhatsApp or phone (optional)",
      subjectLabel: "Topic",
      messageLabel: "Your message",
      sendButton: "Send Enquiry",
      successTitle: "Enquiry received",
      successBody:
        "Thank you for writing. We have sent a copy to your inbox and Dr. Merlet will respond within 24 hours.",
    },
    footer: {
      tagline:
        "A calm, light-filled Reiki healing centre in Adyar, Chennai, offering in-person and distance healing worldwide.",
      practice: "Practice",
      learn: "Learn & Connect",
      legal: "Compliance",
      disclaimer:
        "Complementary Care Notice: Reiki is a gentle relaxation and energy-balancing practice. It does not diagnose, treat, or replace licensed medical or psychological care.",
      rights: "Serenia Reiki Healing Centre. All rights reserved.",
    },
    common: {
      inPerson: "In-person · Chennai",
      distance: "Distance · Video / Audio",
      bothModes: "In-person or Distance",
      minutes: "mins",
      bookNow: "Book Now",
      learnMore: "Learn more",
      readArticle: "Read article",
      whatsappPrefill: "Namaste Dr. Merlet, I would like to enquire about a Reiki session at Serenia.",
      whatsappFloatLabel: "Chat on WhatsApp",
      cookieText:
        "We use privacy-friendly cookies only to remember your language and, if you allow, understand how visitors use Serenia.",
      cookieAccept: "Accept analytics",
      cookieDecline: "Essential only",
      prevSlide: "Previous",
      nextSlide: "Next",
    },
  },
  ta: {
    nav: {
      sessions: "அமர்வுகள்",
      about: "எங்களைப் பற்றி",
      courses: "பயிற்சிகள்",
      stories: "அனுபவங்கள்",
      journal: "கட்டுரைகள்",
      gallery: "புகைப்படங்கள்",
      faq: "கேள்விகள்",
      contact: "தொடர்பு",
      bookSession: "முன்பதிவு செய்க",
      admin: "நிர்வாகம்",
    },
    hero: {
      title: "உங்கள் மனதை அமைதிப்படுத்துங்கள், இயல்பான சமநிலையை மீட்டெடுங்கள்.",
      subtitle:
        "சென்னையில் நேரடியாகவும் உலகம் முழுவதும் தொலைநிலை மூலமாகவும் மென்மையான உசுய் ரெய்கி அமர்வுகள். மன அழுத்தம் நீங்கவும் ஆழ்ந்த உறக்கத்திற்கும் ஒரு அமைதியான இடம்.",
      primaryCta: "அமர்வை முன்பதிவு செய்க",
      secondaryCta: "அமர்வுகளைப் பார்க்க",
      trustItems: [
        "உசுய் ஷிகி ரியோஹோ மரபு",
        "அடையாறு, சென்னையில் நேரடி அமர்வு",
        "நேர மண்டலத்திற்கு ஏற்ப தொலைநிலை அமர்வு",
        "பாதுகாப்பான & முழுமையான அணுகுமுறை",
      ],
    },
    home: {
      sessionsTitle: "ரெய்கி அமர்வுகள்",
      sessionsSubtitle:
        "சென்னையில் உள்ள எங்கள் அமைதியான அறையிலோ அல்லது உங்கள் இல்லத்திலிருந்தபடியோ உங்கள் தேவைக்கேற்ற அமர்வைத் தேர்ந்தெடுக்கலாம்.",
      viewAllSessions: "அனைத்து அமர்வுகளையும் ஒப்பிடுக",
      supportsTitle: "ரெய்கி எவற்றிற்கு உதவுகிறது",
      supportsSubtitle:
        "மன அழுத்தம் அதிகமாகும் போதும், ஆழ்ந்த ஓய்வு தேவைப்படும் போதும் செரினியா துணை நிற்கிறது.",
      supportsItems: [
        {
          title: "மன அழுத்தம் & சோர்வு",
          desc: "தொடர் பதற்றத்திலிருந்து விடுபட்டு ஆழ்ந்த மன அமைதியை அடைய உதவுகிறது.",
          href: "/sessions/grounding-usui-reiki",
        },
        {
          title: "ஆழ்ந்த உறக்கம்",
          desc: "ரெய்கி மற்றும் இசைக் கிண்ணங்களின் ஒலி மூலம் இரவு நேர அமைதியைத் தருகிறது.",
          href: "/sessions/deep-sleep-sound-reiki",
        },
        {
          title: "தொலைநிலை அமர்வு",
          desc: "உங்கள் இல்லத்திலிருந்தபடியே உங்கள் நேர மண்டலத்தில் நேரலை அமர்வு.",
          href: "/sessions/distance-reiki-healing",
        },
        {
          title: "மனத் தெளிவு",
          desc: "வாழ்க்கை மாற்றங்கள் மற்றும் உணர்ச்சிப் போராட்டங்களுக்கான 90 நிமிட அமர்வு.",
          href: "/sessions/emotional-clarity-alignment",
        },
      ],
      howItWorksTitle: "அமர்வு எவ்வாறு நடைபெறும்",
      howItWorksSubtitle: "அவசரமின்றி, உங்கள் மனநிலைக்கு மதிப்பளிக்கும் தெளிவான செயல்முறை.",
      steps: [
        {
          title: "இடம் மற்றும் நேரத்தைத் தேர்வு செய்க",
          desc: "சென்னையில் நேரடி அமர்வு அல்லது உங்கள் நேர மண்டலத்தில் தொலைநிலை அமர்வைத் தேர்ந்தெடுக்கவும்.",
        },
        {
          title: "அமைதியான உரையாடல்",
          desc: "அமர்வின் தொடக்கத்தில் 10 நிமிடங்கள் உங்கள் தேவைகளையும் மனநிலையையும் பகிர்ந்து கொள்ளலாம்.",
        },
        {
          title: "ஓய்வு மற்றும் ஆற்றல் பெறுதல்",
          desc: "வசதியான இருக்கை அல்லது படுக்கையில் ஓய்வெடுக்கையில் மென்மையான ரெய்கி ஆற்றல் அமைதியைத் தரும்.",
        },
        {
          title: "மென்மையான நிறைவு",
          desc: "அமர்வுக்குப் பின் தண்ணீர் அருந்துதல் மற்றும் ஓய்வுக்கான எளிய குறிப்புகளைப் பெறுவீர்கள்.",
        },
      ],
      breathTitle: "முன்பதிவுக்கு முன் ஒரு நிமிட அமைதி",
      breathSubtitle: "உங்கள் தோள்களைத் தளர்த்த மென்மையான 4-4-6 மூச்சுப் பயிற்சியை முயற்சிக்கவும்.",
      breathStart: "மூச்சுப் பயிற்சியைத் தொடங்குக",
      breathStop: "நிறுத்துக",
      breathPhases: {
        ready: "தயாரானதும் தொடங்கவும்",
        inhale: "மெதுவாக மூச்சை உள்ளிழுக்கவும் · 4 வி",
        hold: "அமைதியாக நிறுத்தவும் · 4 வி",
        exhale: "மெதுவாக மூச்சை வெளிவிடவும் · 6 வி",
      },
      aboutTitle: "அனயா சுந்தரம்",
      aboutBody:
        "9 ஆண்டுகளுக்கும் மேலாக சென்னையில் ரெய்கி பயிற்சி மற்றும் சிகிச்சை அளித்து வரும் சான்றளிக்கப்பட்ட உசுய் ரெய்கி மாஸ்டர். பாரம்பரிய ரெய்கியை நவீன மன அழுத்த மேலாண்மையுடன் இணைக்கிறார்.",
      aboutHighlights: [
        "9+ ஆண்டுகள் அனுபவம்",
        "1,200+ அமர்வுகள்",
        "தமிழ் · English · हिन्दी",
      ],
      aboutCta: "அனயாவைப் பற்றி மேலும் அறிக",
      coursesTitle: "சிறிய குழுக்களில் ரெய்கி கற்க",
      coursesSubtitle: "அடையாறு மையத்தில் வார இறுதி நேரடி ரெய்கி பயிற்சி வகுப்புகள்.",
      viewAllCourses: "அனைத்து பயிற்சிகளையும் பார்க்க",
      atmosphereTitle: "அடையாறு மையத்தின் அமைதி",
      atmosphereSubtitle: "இயற்கையான காலை ஒளி, தூய பருத்தித் துணிகள் மற்றும் அமைதியான சூழல்.",
      viewGallery: "புகைப்படங்களைப் பார்க்க",
      storiesTitle: "பயனர்களின் அனுபவங்கள்",
      storiesSubtitle: "நல்ல உறக்கம் மற்றும் மன அமைதி குறித்த உண்மையான பகிர்வுகள்.",
      viewAllStories: "அனைத்து அனுபவங்களையும் படிக்க",
      packagesTitle: "தொடர் பராமரிப்புத் திட்டங்கள்",
      packagesSubtitle:
        "ஆழ்ந்த அமைதிக்கு 3 முதல் 5 அமர்வுகள் உதவும். முன்பதிவின் போது தொடர் அமர்வுகள் குறித்துக் கேட்கலாம்.",
      packagesNote: "ஆன்லைன் தொகுப்பு கட்டணம் V2-இல் வரும் — முன்பதிவின் போது அனயாவிடம் கேட்கலாம்.",
      faqTitle: "பொதுவான கேள்விகள்",
      viewAllFaq: "அனைத்து கேள்விகளையும் பார்க்க",
      newsletterTitle: "அமைதிக்கான மாதக் குறிப்புகள்",
      newsletterSubtitle:
        "மாதம் இருமுறை தூக்கம், மன அமைதி மற்றும் ரெய்கி வகுப்புகள் பற்றிய கட்டுரைகள்.",
      newsletterPlaceholder: "you@example.com",
      newsletterButton: "இணைக",
      newsletterSuccess: "நன்றி — உங்கள் மின்னஞ்சல் இணைக்கப்பட்டது.",
    },
    booking: {
      title: "ரெய்கி அமர்வு முன்பதிவு",
      subtitle:
        "உங்கள் அமர்வு மற்றும் நேரத்தைத் தேர்ந்தெடுக்கவும். அனயா உங்கள் கோரிக்கையை மின்னஞ்சல் மற்றும் வாட்ஸ்அப் மூலம் உறுதிப்படுத்துவார்.",
      steps: ["அமர்வு", "தேதி & நேரம்", "விவரங்கள்", "சரிபார்ப்பு", "உறுதி"],
      selectService: "அமர்வைத் தேர்ந்தெடுக்கவும்",
      selectDateTime: "தேதி மற்றும் நேரத்தைத் தேர்ந்தெடுக்கவும்",
      yourDetails: "உங்கள் தொடர்பு விவரங்கள்",
      reviewRequest: "முன்பதிவு விவரங்களைச் சரிபார்க்கவும்",
      confirmed: "கோரிக்கை பெறப்பட்டது",
      nextAvailable: "அடுத்த கிடைக்கும் நேரத்திற்குச் செல்க",
      timezoneLabel: "உங்கள் நேர மண்டலம்",
      noSlots: "இந்தத் தேதியில் நேரங்கள் இல்லை. வேறு நாளைத் தேர்ந்தெடுக்கவும்.",
      continueBtn: "தொடர்க",
      backBtn: "பின்செல்க",
      submitBtn: "முன்பதிவு கோரிக்கையை அனுப்புக",
      submittingBtn: "அனுப்பப்படுகிறது…",
      consentLabel:
        "ரெய்கி ஒரு துணை நலவாழ்வுப் பயிற்சி மட்டுமே, மருத்துவ சிகிச்சைக்கு மாற்றல்ல என்பதைப் புரிந்துகொள்கிறேன்.",
      disclaimerNotice:
        "V1-இல் ஆன்லைன் கட்டணம் வசூலிக்கப்படாது. நேரம் உறுதியானதும் UPI விவரங்கள் அனுப்பப்படும்.",
      addToCalendar: "காலண்டரில் சேர் (.ics)",
      whatsappShare: "வாட்ஸ்அப்பில் அனயாவிடம் பேச",
      aftercareTitle: "அமர்வுக்கு முன்",
      bookAnother: "மற்றொரு அமர்வு முன்பதிவு செய்க",
    },
    contact: {
      title: "எங்களுடன் தொடர்பு கொள்ள",
      subtitle:
        "தொலைநிலை ரெய்கி அல்லது வகுப்புகள் குறித்துக் கேள்விகள் உள்ளதா? தயங்காமல் எழுதுங்கள்.",
      nameLabel: "முழு பெயர்",
      emailLabel: "மின்னஞ்சல்",
      phoneLabel: "வாட்ஸ்அப் / தொலைபேசி (விருப்பம்)",
      subjectLabel: "தலைப்பு",
      messageLabel: "உங்கள் செய்தி",
      sendButton: "செய்தி அனுப்புக",
      successTitle: "செய்தி பெறப்பட்டது",
      successBody: "நன்றி. 24 மணி நேரத்திற்குள் அனயா உங்களைத் தொடர்பு கொள்வார்.",
    },
    footer: {
      tagline:
        "அடையாறு, சென்னையில் அமைந்துள்ள அமைதியான ரெய்கி மையம் — நேரடி மற்றும் தொலைநிலை அமர்வுகள்.",
      practice: "சேவைகள்",
      learn: "கற்க & இணைய",
      legal: "விதிகள்",
      disclaimer:
        "குறிப்பு: ரெய்கி ஒரு மன அமைதிப் பயிற்சியாகும். இது மருத்துவ அல்லது உளவியல் சிகிச்சைக்கு மாற்றாகாது.",
      rights: "செரினியா ரெய்கி மையம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
    common: {
      inPerson: "நேரடி · சென்னை",
      distance: "தொலைநிலை · ஆன்லைன்",
      bothModes: "நேரடி அல்லது தொலைநிலை",
      minutes: "நிமிடங்கள்",
      bookNow: "முன்பதிவு செய்க",
      learnMore: "மேலும் அறிக",
      readArticle: "கட்டுரையைப் படிக்க",
      whatsappPrefill: "வணக்கம் அனயா, செரினியாவில் ரெய்கி அமர்வு குறித்து அறிய விரும்புகிறேன்.",
      whatsappFloatLabel: "வாட்ஸ்அப் உரையாடல்",
      cookieText:
        "உங்கள் மொழித் தேர்வை நினைவில் கொள்ளவும், அனுமதித்தால் தளப் பயன்பாட்டை அறியவும் குக்கீகளைப் பயன்படுத்துகிறோம்.",
      cookieAccept: "அனுமதிக்கவும்",
      cookieDecline: "அவசியமானவை மட்டும்",
      prevSlide: "முந்தைய",
      nextSlide: "அடுத்த",
    },
  },
  hi: {
    nav: {
      sessions: "सत्र",
      about: "परिचय",
      courses: "कोर्स",
      stories: "अनुभव",
      journal: "लेख",
      gallery: "गैलरी",
      faq: "सवाल-जवाब",
      contact: "संपर्क",
      bookSession: "सत्र बुक करें",
      admin: "हीलर पोर्टल",
    },
    hero: {
      title: "अपने मन को शांत करें, भीतर का संतुलन फिर से पाएं।",
      subtitle:
        "चेन्नई में व्यक्तिगत रूप से और दुनिया भर में डिस्टेंस हीलिंग के माध्यम से सौम्य उसुई रेकी सत्र। तनाव मुक्ति, गहरी नींद और मानसिक स्पष्टता का शांत स्थान।",
      primaryCta: "सत्र बुक करें",
      secondaryCta: "सत्र देखें",
      trustItems: [
        "उसुई शिकी रयोहो परंपरा",
        "अड्यार, चेन्नई में व्यक्तिगत सत्र",
        "सभी टाइम ज़ोन में डिस्टेंस सत्र",
        "सौम्य और सुरक्षित देखभाल",
      ],
    },
    home: {
      sessionsTitle: "हीलिंग सत्र",
      sessionsSubtitle:
        "चाहे आप चेन्नई में हमारे शांत कक्ष में आएं या अपने घर से जुड़ें, हर सत्र आपकी वर्तमान स्थिति के अनुसार होता है।",
      viewAllSessions: "सभी सत्रों की तुलना करें",
      supportsTitle: "रेकी किन स्थितियों में सहायक है",
      supportsSubtitle:
        "जब आराम दूर लगे या मन भारी हो, तब सेरेनिया आपको शांत सहारा देता है।",
      supportsItems: [
        {
          title: "तनाव और थकान",
          desc: "लगातार मानसिक दबाव से निकलकर गहरे विश्राम में आने में मदद।",
          href: "/sessions/grounding-usui-reiki",
        },
        {
          title: "गहरी नींद",
          desc: "रेकी और सिंगिंग बाउल की ध्वनि से रात के विचारों को शांत करें।",
          href: "/sessions/deep-sleep-sound-reiki",
        },
        {
          title: "डिस्टेंस हीलिंग",
          desc: "अपने घर के आराम से अपने टाइम ज़ोन में लाइव सत्र।",
          href: "/sessions/distance-reiki-healing",
        },
        {
          title: "भावनात्मक स्पष्टता",
          desc: "जीवन के बदलावों या भारीपन के लिए 90 मिनट का शांत समय।",
          href: "/sessions/emotional-clarity-alignment",
        },
      ],
      howItWorksTitle: "सत्र कैसे होता है",
      howItWorksSubtitle: "बिना किसी जल्दबाज़ी के, आपकी गति के सम्मान के साथ।",
      steps: [
        {
          title: "स्थान और समय चुनें",
          desc: "चेन्नई में व्यक्तिगत विज़िट या अपने स्थानीय समय क्षेत्र में लाइव डिस्टेंस सत्र चुनें।",
        },
        {
          title: "शांत बातचीत से शुरुआत",
          desc: "शुरुआती 10 मिनट हम आपकी वर्तमान भावनात्मक और शारीरिक स्थिति को समझने में लगाते हैं।",
        },
        {
          title: "आराम करें और ग्रहण करें",
          desc: "आरामदायक सहारे के साथ लेटकर या बैठकर सौम्य रेकी ऊर्जा द्वारा गहरी शांति का अनुभव करें।",
        },
        {
          title: "सहज समापन",
          desc: "सत्र के बाद सहज संवाद और पानी व विश्राम से जुड़े सरल सुझाव प्राप्त करें।",
        },
      ],
      breathTitle: "बुकिंग से पहले एक शांत पल",
      breathSubtitle: "अपने कंधों को ढीला छोड़ने के लिए 4-4-6 श्वास लय का अभ्यास करें।",
      breathStart: "1 मिनट श्वास शुरू करें",
      breathStop: "रुकें",
      breathPhases: {
        ready: "तैयार होने पर शुरू करें",
        inhale: "धीरे-धीरे सांस लें · 4 सेकंड",
        hold: "शांत रुकें · 4 सेकंड",
        exhale: "सांस छोड़ें और शिथिल हों · 6 सेकंड",
      },
      aboutTitle: "अनाया सुंदरम से मिलें",
      aboutBody:
        "चेन्नई में 9 वर्षों से अधिक के अनुभव के साथ प्रमाणित उसुई रेकी मास्टर टीचर। अनाया पारंपरिक जापानी रेकी को तनाव और तंत्रिका तंत्र के विश्राम की आधुनिक समझ से जोड़ती हैं।",
      aboutHighlights: [
        "9+ वर्षों का अनुभव",
        "1,200+ सत्र",
        "हिन्दी · English · தமிழ்",
      ],
      aboutCta: "अनाया की कहानी पढ़ें",
      coursesTitle: "छोटे समूहों में रेकी सीखें",
      coursesSubtitle: "अड्यार, चेन्नई में सप्ताहांत प्रशिक्षण और प्रमाणन।",
      viewAllCourses: "सभी कोर्स देखें",
      atmosphereTitle: "अड्यार सैंक्चुअरी की झलक",
      atmosphereSubtitle: "सुबह की नरम धूप, सूती चादरें और हर सत्र के बीच शांत अंतराल।",
      viewGallery: "गैलरी देखें",
      storiesTitle: "ग्राहकों के अनुभव",
      storiesSubtitle: "नींद, शांति और भावनात्मक सहजता पर सच्चे विचार।",
      viewAllStories: "और अनुभव पढ़ें",
      packagesTitle: "नियमित देखभाल योजनाएं",
      packagesSubtitle:
        "गहरा विश्राम अक्सर तीन से पांच सत्रों में विकसित होता है। बुकिंग के समय मल्टी-सत्र पैक के बारे में पूछ सकते हैं।",
      packagesNote: "ऑनलाइन पैकेज भुगतान V2 में आएगा — बुकिंग अनुरोध में अनाया से पूछें।",
      faqTitle: "सामान्य प्रश्न",
      viewAllFaq: "सभी प्रश्न देखें",
      newsletterTitle: "शांति और ऊर्जा पर सौम्य लेख",
      newsletterSubtitle:
        "नींद, मानसिक शांति और आगामी रेकी सत्रों पर महीने में दो विचारशील लेख। कोई स्पैम नहीं।",
      newsletterPlaceholder: "you@example.com",
      newsletterButton: "सदस्यता लें",
      newsletterSuccess: "धन्यवाद — आप हमारी सूची में जुड़ गए हैं।",
    },
    booking: {
      title: "रेकी सत्र का अनुरोध करें",
      subtitle:
        "अपना सत्र और पसंदीदा समय चुनें। अनाया हर V1 अनुरोध की व्यक्तिगत रूप से ईमेल और व्हाट्सएप द्वारा पुष्टि करती हैं।",
      steps: ["सत्र", "तिथि और समय", "विवरण", "समीक्षा", "पुष्टि"],
      selectService: "सत्र चुनें",
      selectDateTime: "तिथि और समय चुनें",
      yourDetails: "आपका संपर्क विवरण",
      reviewRequest: "अपने बुकिंग अनुरोध की समीक्षा करें",
      confirmed: "अनुरोध प्राप्त हुआ",
      nextAvailable: "अगला उपलब्ध समय देखें",
      timezoneLabel: "आपका टाइम ज़ोन",
      noSlots: "इस तिथि पर कोई स्लॉट उपलब्ध नहीं है। कृपया अन्य दिन चुनें।",
      continueBtn: "आगे बढ़ें",
      backBtn: "पीछे",
      submitBtn: "बुकिंग अनुरोध भेजें",
      submittingBtn: "अनुरोध भेजा जा रहा है…",
      consentLabel:
        "मैं समझता/समझती हूँ कि रेकी एक पूरक कल्याण अभ्यास है और चिकित्सा उपचार का विकल्प नहीं है।",
      disclaimerNotice:
        "V1 में ऑनलाइन भुगतान नहीं लिया जाता। समय की पुष्टि के बाद आपको ईमेल पर UPI विवरण मिलेंगे।",
      addToCalendar: "कैलेंडर में जोड़ें (.ics)",
      whatsappShare: "व्हाट्सएप पर अनाया से बात करें",
      aftercareTitle: "सत्र से पहले",
      bookAnother: "एक और सत्र बुक करें",
    },
    contact: {
      title: "संपर्क करें",
      subtitle:
        "डिस्टेंस रेकी, पहले सत्र या लेवल I और II कोर्स के बारे में कोई प्रश्न है? हमें लिखें।",
      nameLabel: "पूरा नाम",
      emailLabel: "ईमेल पता",
      phoneLabel: "व्हाट्सएप या फ़ोन (वैकल्पिक)",
      subjectLabel: "विषय",
      messageLabel: "आपका संदेश",
      sendButton: "संदेश भेजें",
      successTitle: "संदेश प्राप्त हुआ",
      successBody: "लिखने के लिए धन्यवाद। अनाया 24 घंटे के भीतर उत्तर देंगी।",
    },
    footer: {
      tagline:
        "अड्यार, चेन्नई में एक शांत, प्रकाशमय रेकी केंद्र — व्यक्तिगत और वैश्विक डिस्टेंस हीलिंग।",
      practice: "अभ्यास",
      learn: "सीखें और जुड़ें",
      legal: "नियम",
      disclaimer:
        "पूरक देखभाल सूचना: रेकी एक सौम्य विश्राम और ऊर्जा संतुलन अभ्यास है। यह चिकित्सा या मनोवैज्ञानिक उपचार का विकल्प नहीं है।",
      rights: "सेरेनिया रेकी सैंक्चुअरी। सर्वाधिकार सुरक्षित।",
    },
    common: {
      inPerson: "व्यक्तिगत · चेन्नई",
      distance: "डिस्टेंस · वीडियो / ऑडियो",
      bothModes: "व्यक्तिगत या डिस्टेंस",
      minutes: "मिनट",
      bookNow: "बुक करें",
      learnMore: "और जानें",
      readArticle: "लेख पढ़ें",
      whatsappPrefill: "नमस्ते अनाया, मैं सेरेनिया में रेकी सत्र के बारे में जानकारी चाहता/चाहती हूँ।",
      whatsappFloatLabel: "व्हाट्सएप पर चैट करें",
      cookieText:
        "हम आपकी भाषा याद रखने और आपकी अनुमति होने पर साइट के उपयोग को समझने के लिए कुकीज़ का उपयोग करते हैं।",
      cookieAccept: "अनुमति दें",
      cookieDecline: "केवल आवश्यक",
      prevSlide: "पिछला",
      nextSlide: "अगला",
    },
  },
};
