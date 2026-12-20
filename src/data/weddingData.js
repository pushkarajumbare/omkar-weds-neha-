/**
 * Centralized Wedding Data Configuration — Omkar Weds Neha
 * Single source of truth for all names, dates, venues, photos, music & settings.
 *
 * Verified directly against the uploaded Marathi printed wedding invitation card:
 *   WhatsApp Image 2026-12-20 at 07.28.19.jpeg
 */

export const weddingData = {
  theme: {
    activePalette: "pushkar-lotus-blush",
    showPaletteSwitcher: true,
    availablePalettes: [
      { key: "jaipur-rose-coral", label: "Jaipur Rose", swatch: "#D15366" },
      { key: "udaipur-marigold", label: "Udaipur Marigold", swatch: "#E08728" },
      { key: "pushkar-lotus-blush", label: "Pushkar Blush", swatch: "#DF93A4" },
      { key: "jodhpur-sage-palace", label: "Jodhpur Sage", swatch: "#4D887A" }
    ],
    enablePetals: true,
    enableButterflies: true,
    enableGoldSparkles: true,
    enableScratchReveal: true,
    enableAmbientMusic: true,
    petalDensity: "medium"
  },

  event: {
    eyebrow: "WEDDING CEREMONY",
    dateISO: "2027-02-02T12:11:00+05:30",
    displayDate: "Tuesday, 2 February 2027",
    displayTime: "12:11 PM",
    durationHours: 4,
    auspiciousTimeLabel: "Auspicious Muhurat",
    traditionalCalendarDate: "Pausha Krishna 11, Shaka 1948",
    calendarTitle: "Omkar Weds Neha — Wedding Ceremony",
    calendarDescription:
      "With the blessings of our elders, the Ghugare and Pokharkar families cordially invite you to celebrate the wedding ceremony of Omkar Ghugare and Neha Pokharkar on Tuesday, 2 February 2027, at 12:11 PM at Gajraj Palace Mangal Karyalay, Latur, Maharashtra."
  },

  couple: {
    groomPrefix: "Chi.",
    groomFirstName: "Omkar",
    groomFullName: "Omkar Ghugare",

    bridePrefix: "Chi. Sau. Ka.",
    brideFirstName: "Neha",
    brideFullName: "Neha Pokharkar",

    connectorWord: "weds",

    heroQuote:
      "Two hearts united by love, blessed by elders, and celebrated with joy.",

    coupleEmail: "",
    contactPhone: ""
  },

  families: {
    hostFamilyName: "The Ghugare Family",
    invitationTitle: "Cordial Invitation",

    invocationLines: [
      "|| Shree Gajanan Prasanna ||",
      "|| Shree Tuljabhavani Prasanna ||",
      "|| Shree Shiv Prasanna ||"
    ],

    invitationBody:
      "With the blessings of the Almighty and our beloved elders, the Ghugare family cordially invites all relatives, friends, and well-wishers to celebrate the auspicious wedding ceremony of Omkar and Neha.",

    invitationNote:
      "Your gracious presence and heartfelt blessings will make this occasion truly special.",

    giftNote: "Kindly note: Gifts are respectfully not expected.",

    blessingsEyebrow: "TWO FAMILIES, ONE BEAUTIFUL UNION",
    blessingsHeading: "With Blessings From Both Families",

    inviter: {
      name: "Shri Limbaraj Irappa Ghugare",
      family: "The Ghugare Family"
    },

    groomSide: {
      label: "THE GROOM",
      familyLabel: "Groom's Family",
      lineage:
        "Grandson of Late Gangabai and Late Shivraj Irappa Ghugare, and beloved son of Smt. Asha and Shri. Chandrashekhar Shivraj Ghugare.",
      residence: "Native: Dharashiv · Residing in Latur, Maharashtra."
    },

    brideSide: {
      label: "THE BRIDE",
      familyLabel: "Bride's Family",
      lineage:
        "Granddaughter of Late Sakharubai and Late Shankarappa Pokharkar, and beloved daughter of Smt. Kusum and Shri. Ramlingappa Pokharkar.",
      residence: "Ambajogai, Maharashtra."
    },

    extendedFamily: [
      "Smt. Sunita & Shri. Anil Limbaraj Ghugare",
      "Smt. Asha & Shri. Chandrashekhar Shivraj Ghugare",
      "Smt. Nita & Shri. Sanjay Limbaraj Ghugare",
      "Smt. Vidya & Shri. Gangadhar Shivraj Ghugare",
      "Smt. Bhavana & Shri. Sushil Subhash Ghugare",
      "Smt. Prerana & Shri. Sudhir Subhash Ghugare",
      "Smt. Seema & Shri. Sushant Subhash Ghugare",
      "Smt. Pranjali & Shri. Sandeep Anil Ghugare",
      "Smt. Ratnamala Subhash Ghugare"
    ],

    familyChildren: "Suraj, Piyush, Shaurya, Kshitij & the entire Ghugare family."
  },

  welcomeCommittee: [
    "Shri. Dagadu Vinayak Khochare",
    "Shri. Gangadhar Shivraj Ghugare",
    "Shri. Nagnath Kilche",
    "Shri. Ravi Garule"
  ],

  eventCoordinators: [
    "Somnath Khochare",
    "Aditya Kanade",
    "Shubham Umbare",
    "Piyush Ghugare",
    "Tanmay Lamture",
    "Gajanan Umbare"
  ],

  venue: {
    eyebrow: "WHEN & WHERE",
    heading: "Wedding Details",
    subtext: "Tuesday, 2 February 2027 · 12:11 PM · Latur, Maharashtra",
    name: "Gajraj Palace Mangal Karyalay",
    addressLine1: "Bypass Road, Near Podar School,",
    addressLine2: "Latur, Maharashtra, India.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gajraj+Palace+Mangal+Karyalay+Bypass+Road+Near+Podar+School+Latur+Maharashtra",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Gajraj+Palace+Mangal+Karyalay+Latur+Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  /**
   * Real couple photographs converted cleanly from root HEIC/MOV originals:
   *  - IMG_2484.HEIC -> public/images/IMG_2484.jpg
   *  - IMG_2492.HEIC -> public/images/IMG_2492.jpg
   *  - IMG_8326.HEIC -> public/images/IMG_8326.jpg
   *  - IMG_2491.MOV (middle smiling frame) -> public/images/IMG_2491_moment.jpg
   * (WhatsApp Image 2026-12-20 at 07.28.19.jpeg is the printed Marathi card, not a couple portrait.)
   */
  gallery: {
    heroLeft: {
      src: "/images/IMG_2492.jpg",
      alt: "Omkar and Neha gazing warmly into each other's eyes",
      caption: "Two Hearts Aligned"
    },
    heroCenter: {
      src: "/images/IMG_2484.jpg",
      alt: "Omkar and Neha smiling together in traditional attire",
      caption: "A Beautiful Beginning"
    },
    heroRight: {
      src: "/images/IMG_8326.jpg",
      alt: "Omkar and Neha holding hands",
      caption: "Hand in Hand"
    },
    footerPolaroidLeft: {
      src: "/images/IMG_2484.jpg",
      alt: "Omkar and Neha — timeless monochrome portrait",
      caption: "Timeless Portrait",
      grayscale: true
    },
    footerPolaroidRight: {
      src: "/images/IMG_2491_moment.jpg",
      alt: "Omkar and Neha — joyful smiling portrait",
      caption: "Joyful Smiles",
      grayscale: false
    }
  },

  story: {
    eyebrow: "A GLIMPSE OF OUR JOURNEY",
    heading: "Our Story",
    subtext:
      "Every photograph holds a cherished moment, a gentle smile, and a memory kept forever.",
    chapters: [
      {
        label: "CHAPTER ONE",
        title: "Two Hearts Aligned",
        text:
          "Warm smiles, intertwined hands, and a quiet promise of love and companionship as we step toward forever.",
        image: "/images/IMG_2492.jpg",
        imageAlt: "Omkar and Neha smiling warmly at each other"
      },
      {
        label: "CHAPTER TWO",
        title: "Gentle Gestures",
        text:
          "Simple moments of laughter and affection that blossomed into a lifelong bond blessed by both families.",
        image: "/images/IMG_8326.jpg",
        imageAlt: "Omkar looking affectionately at Neha"
      }
    ]
  },

  subEvents: [
    {
      id: "haldi-devkarya",
      enabled: true,
      name: "Haldi & Devkarya",
      date: "Monday, 1 February 2027",
      time: "Evening",
      note: "Hosted at the wedding venue with family blessings and festive traditions."
    },
    {
      id: "wedding-main",
      enabled: true,
      name: "Wedding Ceremony",
      date: "Tuesday, 2 February 2027",
      time: "12:11 PM",
      note: "Join us at the auspicious muhurat to bless Omkar and Neha."
    }
  ],

  footer: {
    heading: "With Love & Gratitude",
    blessingQuote:
      "May this sacred union always blossom with love, trust, and endless happiness. Your gracious presence and heartfelt blessings are the greatest gifts we could ever ask for.",
    replayButtonLabel: "REPLAY WELCOME",
    footerCreditLine:
      "WEDDING CEREMONY · WITH WARM REGARDS: THE GHUGARE FAMILY",
    designerCredit: ""
  },

  /** Real copied audio file from workspace root: reunited.mp3 */
  audio: {
    src: "/audio/reunited.mp3",
    volume: 0.35,
    fallbackSynthChimes: true
  },

  optionalRsvp: {
    enabled: false,
    whatsappNumber: "919689485568",
    prefillMessage:
      "Namaste! We are delighted to attend Omkar and Neha's wedding on 2 February 2027."
  }
};

export default weddingData;
