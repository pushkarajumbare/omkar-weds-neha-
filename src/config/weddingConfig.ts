export type Language = 'en' | 'mr';

export interface LocalizedText {
  en: string;
  mr: string;
}

export interface PersonProfile {
  firstName: LocalizedText;
  surname: LocalizedText;
  /** Optional portrait path relative to /public, e.g. "/images/groom/portrait.jpg" */
  photo: string;
  photoAlt: LocalizedText;
  /** Optional short introduction shown below name when supplied */
  description: LocalizedText;
  /** Optional short family line shown beneath name when supplied */
  familyLine: LocalizedText;
}

export interface FamilyMember {
  name: LocalizedText;
  relation: LocalizedText;
}

export interface FamilyInfo {
  /** e.g. "Ghugare Family" */
  title: LocalizedText;
  /** e.g. "Mr. & Mrs. ..." — leave empty until confirmed */
  parentsNames: LocalizedText;
  /** Optional residence city/town — leave empty until confirmed */
  residence: LocalizedText;
  /** Optional family introduction message */
  introMessage: LocalizedText;
  /** Optional family photograph path, e.g. "/images/family/groom-family.jpg" */
  photo: string;
  photoAlt: LocalizedText;
  /** Additional family members — leave [] until confirmed */
  members: FamilyMember[];
}

export interface StoryMilestone {
  id: string;
  /** Optional chapter label, e.g. "Chapter One" or "2024" */
  dateLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  /** Optional photo path(s) */
  photos: Array<{
    src: string;
    alt: LocalizedText;
    caption?: LocalizedText;
  }>;
}

export type GalleryCategory =
  | 'couple'
  | 'groom'
  | 'bride'
  | 'family'
  | 'prewedding'
  | 'engagement'
  | 'memories';

export interface GalleryPhoto {
  id: string;
  src: string;
  category: GalleryCategory;
  title: LocalizedText;
  caption: LocalizedText;
  /** Controls visual aspect framing in the responsive grid */
  orientation?: 'portrait' | 'landscape' | 'square';
}

export interface WeddingEvent {
  id: string;
  type: 'haldi' | 'mehendi' | 'wedding' | 'reception' | 'other';
  title: LocalizedText;
  /** ISO date YYYY-MM-DD (required for confirmed events) */
  date: string;
  /** Optional 24-hour times "HH:mm" in Asia/Kolkata — leave empty until confirmed */
  startTime: string;
  endTime: string;
  /** Optional formatted display time override (e.g., muhurat note) */
  displayTime: LocalizedText;
  venueName: string;
  address: string;
  city: LocalizedText;
  description: LocalizedText;
  /** Optional photo path, e.g. "/images/events/haldi.jpg" */
  photo: string;
  /** Set true ONLY when the event date is confirmed */
  confirmed: boolean;
}

export interface HeroShowcaseItem {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

/**
 * =============================================================================
 * CENTRALIZED WEDDING CONFIGURATION — OMKAR WEDS NEHA
 * =============================================================================
 * Update ONLY this file (and drop images/audio in public/images & public/audio)
 * whenever new family details, timings, venue info, RSVP contact, or photos are
 * finalized. Empty strings ("") and empty arrays ([]) automatically hide
 * unconfirmed fields gracefully so nothing looks unfinished to guests.
 */
export const weddingConfig = {
  /** Default display language ('en' or 'mr') */
  defaultLanguage: 'en' as Language,

  /** Main brand & confirmed wedding date details */
  brand: {
    mainHeading: {
      en: 'OMKAR WEDS NEHA',
      mr: 'ओंकार आणि नेहा',
    } as LocalizedText,
    monogram: 'O & N',
    /** Confirmed wedding date (ISO YYYY-MM-DD) */
    weddingDateISO: '2027-02-02',
    /** Confirmed timezone */
    timezone: 'Asia/Kolkata',
    /** Optional 24-hour ceremony start time "HH:mm" (e.g. "18:31"). Leave "" until confirmed. */
    ceremonyStartTime24: '',
    /** Optional 24-hour ceremony end time "HH:mm". Leave "" until confirmed. */
    ceremonyEndTime24: '',
    /** Optional confirmed auspicious muhurat label. Leave "" until confirmed. */
    muhurat: {
      en: '',
      mr: '',
    } as LocalizedText,
    /** Optional additional ceremony timing note. Leave "" until confirmed. */
    timingNote: {
      en: '',
      mr: '',
    } as LocalizedText,
    city: {
      en: 'Latur',
      mr: 'लातूर',
    } as LocalizedText,
    state: {
      en: 'Maharashtra',
      mr: 'महाराष्ट्र',
    } as LocalizedText,
    country: {
      en: 'India',
      mr: 'भारत',
    } as LocalizedText,
  },

  /** Optional custom hero frame photos (3 arched frames). Leave src "" to show botanical monograms. */
  heroShowcase: [
    {
      src: '',
      alt: { en: 'Omkar Ghugare monogram frame', mr: 'ओंकार घुगरे' },
      caption: { en: 'Omkar Ghugare', mr: 'ओंकार घुगरे' },
    },
    {
      src: '',
      alt: { en: 'Omkar and Neha wedding date frame', mr: '२ फेब्रुवारी २०२७' },
      caption: { en: '2 February 2027', mr: '२ फेब्रुवारी २०२७' },
    },
    {
      src: '',
      alt: { en: 'Neha Pokharkar monogram frame', mr: 'नेहा पोखरकर' },
      caption: { en: 'Neha Pokharkar', mr: 'नेहा पोखरकर' },
    },
  ] as [HeroShowcaseItem, HeroShowcaseItem, HeroShowcaseItem],

  /** Confirmed couple details */
  couple: {
    groom: {
      firstName: { en: 'Omkar', mr: 'ओंकार' },
      surname: { en: 'Ghugare', mr: 'घुगरे' },
      photo: '',
      photoAlt: { en: 'Omkar Ghugare', mr: 'ओंकार घुगरे' },
      description: { en: '', mr: '' },
      familyLine: { en: '', mr: '' },
    } as PersonProfile,
    bride: {
      firstName: { en: 'Neha', mr: 'नेहा' },
      surname: { en: 'Pokharkar', mr: 'पोखरकर' },
      photo: '',
      photoAlt: { en: 'Neha Pokharkar', mr: 'नेहा पोखरकर' },
      description: { en: '', mr: '' },
      familyLine: { en: '', mr: '' },
    } as PersonProfile,
  },

  /** Warm neutral invitation message (update freely when the family provides final wording) */
  invitationMessage: {
    eyebrow: {
      en: 'With Warm Regards & Blessings',
      mr: 'सस्नेह निमंत्रण',
    } as LocalizedText,
    heading: {
      en: 'Cordial Invitation',
      mr: 'शुभ विवाह निमंत्रण',
    } as LocalizedText,
    paragraphs: {
      en: [
        'With joyful hearts and gratitude to our elders, we warmly invite you and your family to share in the happiness of our wedding celebration.',
        'Your gracious presence, love, and heartfelt blessings will make this auspicious occasion truly unforgettable as we begin our journey together.',
      ],
      mr: [
        'आनंदमय अंतःकरणाने आणि वडीलधाऱ्यांच्या आशीर्वादाने, आम्ही आपल्याला आणि आपल्या संपूर्ण परिवाराला आमच्या शुभ विवाह सोहळ्याचे सस्नेह निमंत्रण देत आहोत.',
        'आम्हा दोघांच्या नवीन सहजीवनाच्या या मंगलप्रसंगी आपली उपस्थिती, प्रेम आणि शुभाशीर्वाद हेच आमच्यासाठी अनमोल भेट ठरणार आहे.',
      ],
    },
    /** Optional closing line */
    hostedBy: {
      en: 'With warm regards, the Ghugare & Pokharkar families',
      mr: 'आपले स्नेहाकांक्षी, घुगरे आणि पोखरकर परिवार',
    } as LocalizedText,
  },

  /** Family details — unconfirmed names/members stay empty and hidden gracefully */
  families: {
    groom: {
      title: { en: 'Ghugare Family', mr: 'घुगरे परिवार' },
      parentsNames: { en: '', mr: '' },
      residence: { en: '', mr: '' },
      introMessage: { en: '', mr: '' },
      photo: '',
      photoAlt: { en: 'Ghugare Family', mr: 'घुगरे परिवार' },
      members: [],
    } as FamilyInfo,
    bride: {
      title: { en: 'Pokharkar Family', mr: 'पोखरकर परिवार' },
      parentsNames: { en: '', mr: '' },
      residence: { en: '', mr: '' },
      introMessage: { en: '', mr: '' },
      photo: '',
      photoAlt: { en: 'Pokharkar Family', mr: 'पोखरकर परिवार' },
      members: [],
    } as FamilyInfo,
  },

  /** Our Story milestones — section stays gracefully hidden while empty ([]) */
  story: [] as StoryMilestone[],

  /** Photo Gallery items — add photos to public/images/... and list them here */
  gallery: [] as GalleryPhoto[],

  /**
   * Wedding Celebrations / Events
   * Set confirmed: true ONLY for events with confirmed dates.
   * Haldi, Mehendi, Reception, and other events remain hidden until confirmed.
   */
  events: [
    {
      id: 'wedding-ceremony',
      type: 'wedding',
      title: {
        en: 'Wedding Ceremony',
        mr: 'शुभ विवाह सोहळा',
      },
      date: '2027-02-02',
      startTime: '',
      endTime: '',
      displayTime: { en: '', mr: '' },
      venueName: '',
      address: '',
      city: {
        en: 'Latur, Maharashtra',
        mr: 'लातूर, महाराष्ट्र',
      },
      description: {
        en: 'The wedding ceremony celebrating the union of Omkar Ghugare and Neha Pokharkar.',
        mr: 'ओंकार घुगरे आणि नेहा पोखरकर यांचा शुभ विवाह सोहळा.',
      },
      photo: '',
      confirmed: true,
    },
    {
      id: 'haldi',
      type: 'haldi',
      title: { en: 'Haldi Ceremony', mr: 'हळदी समारंभ' },
      date: '',
      startTime: '',
      endTime: '',
      displayTime: { en: '', mr: '' },
      venueName: '',
      address: '',
      city: { en: 'Latur, Maharashtra', mr: 'लातूर, महाराष्ट्र' },
      description: { en: '', mr: '' },
      photo: '',
      confirmed: false,
    },
    {
      id: 'mehendi',
      type: 'mehendi',
      title: { en: 'Mehendi Ceremony', mr: 'मेहंदी समारंभ' },
      date: '',
      startTime: '',
      endTime: '',
      displayTime: { en: '', mr: '' },
      venueName: '',
      address: '',
      city: { en: 'Latur, Maharashtra', mr: 'लातूर, महाराष्ट्र' },
      description: { en: '', mr: '' },
      photo: '',
      confirmed: false,
    },
    {
      id: 'reception',
      type: 'reception',
      title: { en: 'Reception', mr: 'स्वागत समारंभ' },
      date: '',
      startTime: '',
      endTime: '',
      displayTime: { en: '', mr: '' },
      venueName: '',
      address: '',
      city: { en: 'Latur, Maharashtra', mr: 'लातूर, महाराष्ट्र' },
      description: { en: '', mr: '' },
      photo: '',
      confirmed: false,
    },
  ] as WeddingEvent[],

  /** Venue details — leave empty until confirmed so no arbitrary Latur venue is shown */
  venue: {
    name: '',
    addressLine: '',
    city: { en: 'Latur', mr: 'लातूर' } as LocalizedText,
    state: { en: 'Maharashtra', mr: 'महाराष्ट्र' } as LocalizedText,
    country: { en: 'India', mr: 'भारत' } as LocalizedText,
    postalCode: '',
    /** Optional decimal coordinates, e.g. { lat: 18.4088, lng: 76.5604 } */
    coordinates: null as { lat: number; lng: number } | null,
    /** Optional full Google Maps share/directions link */
    googleMapsUrl: '',
    /** Optional Google Maps embed URL (iframe src) */
    googleMapsEmbedUrl: '',
    /** Optional parking or arrival directions note */
    directionsNote: { en: '', mr: '' } as LocalizedText,
  },

  /**
   * RSVP configuration
   * Leave all contact fields empty until supplied by the family.
   * Supplying whatsappNumber (digits with country code, e.g. "9198XXXXXXXX")
   * automatically unlocks the full interactive RSVP form with WhatsApp sending.
   */
  rsvp: {
    contactName: '',
    /** Country code + digits only, e.g. "919876543210" */
    whatsappNumber: '',
    /** Display phone number with formatting, e.g. "+91 98765 43210" */
    phoneDisplay: '',
    email: '',
    /** Optional real backend endpoint (POST JSON) if configured in future */
    endpointUrl: '',
    /** Optional reply-by ISO date "YYYY-MM-DD" */
    deadlineISO: '',
  },

  /**
   * Background Music
   * Place an MP3 file at public/audio/wedding-music.mp3 and set:
   *   src: '/audio/wedding-music.mp3'
   * While src is "", the floating music button stays gracefully hidden.
   * Music never plays before the guest interacts with the page.
   */
  music: {
    src: '',
    title: {
      en: 'Wedding Melody',
      mr: 'मंगल सनई',
    } as LocalizedText,
    /** If true, starts gently inside the user's "Open Invitation" click gesture */
    startOnOpen: true,
    /** Default playback volume (0.0 to 1.0) */
    volume: 0.45,
  },

  /** Subtle optional closing blessing message */
  closing: {
    heading: {
      en: 'With Love & Gratitude',
      mr: 'सस्नेह आभार',
    } as LocalizedText,
    message: {
      en: 'Thank you for being a cherished part of our lives and celebrating this joyful beginning with us.',
      mr: 'आमच्या आनंदात सहभागी होऊन आम्हाला शुभाशीर्वाद देण्यासाठी आपले मनःपूर्वक आभार.',
    } as LocalizedText,
  },

  /** Optional subtle footer tilted keepsake polaroids */
  optionalPolaroids: [] as Array<{
    src: string;
    alt: LocalizedText;
    caption: LocalizedText;
  }>,
};

export type WeddingConfig = typeof weddingConfig;
