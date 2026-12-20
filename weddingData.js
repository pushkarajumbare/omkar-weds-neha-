
/**
 * Centralized Wedding Data Configuration
 * Omkar Weds Neha
 *
 * All information below is transcribed or translated from
 * the uploaded Marathi wedding invitation.
 *
 * Update this file when actual photographs, contact details,
 * or additional confirmed information become available.
 */

export const weddingData = {
  "_instructions":
    "Personalize this website by editing this file. Wedding information is based on the original Marathi invitation. Do not invent missing details.",

  theme: {
    activePalette: "pushkar-lotus-blush",
    showPaletteSwitcher: false,
    availablePalettes: [
      "jaipur-rose-coral",
      "udaipur-marigold",
      "pushkar-lotus-blush",
      "jodhpur-sage-palace"
    ],
    enablePetals: true,
    enableButterflies: true,
    enableGoldSparkles: true,
    enableScratchReveal: true,
    enableAmbientMusic: false,
    petalDensity: "medium"
  },

  event: {
    eyebrow: "WEDDING CEREMONY",
    dateISO: "2027-02-02T12:11:00+05:30",
    displayDate: "Tuesday, 2 February 2027",
    displayTime: "12:11 PM",
    auspiciousTimeLabel: "Auspicious Wedding Muhurat",
    calendarTitle: "Omkar Weds Neha — Wedding Ceremony",
    calendarDescription:
      "With the blessings of our elders, the Ghugare and Pokharkar families cordially invite you to celebrate the wedding of Omkar Ghugare and Neha Pokharkar on Tuesday, 2 February 2027, at 12:11 PM in Latur, Maharashtra."
  },

  couple: {
    groomPrefix: "Groom",
    groomFirstName: "Omkar",
    groomFullName: "Omkar Ghugare",

    bridePrefix: "Bride",
    brideFirstName: "Neha",
    brideFullName: "Neha Pokharkar",

    connectorWord: "weds",

    heroQuote:
      "Two families, two hearts, and one beautiful beginning. Join us as we celebrate a lifetime of togetherness.",

    coupleEmail: "",
    contactPhone: ""
  },

  families: {
    hostFamilyName: "The Ghugare Family",
    invitationTitle: "A Cordial Invitation",

    invitationBody:
      "With the blessings of the Almighty and our beloved elders, we cordially invite you, along with your family, to the auspicious wedding ceremony of Omkar and Neha. Your presence will make our celebration truly special.",

    invitationNote:
      "We humbly request your presence on this joyous occasion and your heartfelt blessings for the newlyweds.",

    blessingsEyebrow: "WITH THE BLESSINGS OF BOTH FAMILIES",
    blessingsHeading: "Two Families, One Beautiful Union",

    inviter: {
      name: "Shri Limbaraj Irappa Ghugare",
      family: "The Ghugare Family"
    },

    groomSide: {
      label: "THE GROOM",
      familyLabel: "GROOM'S FAMILY",

      lineage:
        "Grandson of Late Gangabai and Late Shivraj Irappa Ghugare; beloved son of Mrs. Asha and Mr. Chandrashekhar Shivraj Ghugare.",

      residence:
        "Native place: Dharashiv. Currently residing in Latur, Maharashtra.",

      parents: [
        "Mrs. Asha Ghugare",
        "Mr. Chandrashekhar Shivraj Ghugare"
      ],

      grandparents: [
        "Late Gangabai Ghugare",
        "Late Shivraj Irappa Ghugare"
      ]
    },

    brideSide: {
      label: "THE BRIDE",
      familyLabel: "BRIDE'S FAMILY",

      lineage:
        "Granddaughter of Late Sakharbai and Late Shankarappa Pokharkar; beloved daughter of Mrs. Kusum and Mr. Ramlingappa Pokharkar.",

      residence:
        "Ambajogai, Maharashtra.",

      parents: [
        "Mrs. Kusum Pokharkar",
        "Mr. Ramlingappa Pokharkar"
      ],

      grandparents: [
        "Late Sakharbai Pokharkar",
        "Late Shankarappa Pokharkar"
      ]
    },

    extendedFamily: [
      "Mrs. Sunita and Mr. Anil Limbaraj Ghugare",
      "Mrs. Asha and Mr. Chandrashekhar Shivraj Ghugare",
      "Mrs. Nita and Mr. Sanjay Limbaraj Ghugare",
      "Mrs. Vidya and Mr. Gangadhar Shivraj Ghugare",
      "Mrs. Bhavana and Mr. Sushil Subhash Ghugare",
      "Mrs. Prerana and Mr. Sudhir Subhash Ghugare",
      "Mrs. Seema and Mr. Sushant Subhash Ghugare",
      "Mrs. Pranjali and Mr. Sandeep Anil Ghugare",
      "Mrs. Ratnamala Subhash Ghugare"
    ],

    familyChildren:
      "Suraj, Piyush, Shaurya, Kshitij and the entire Ghugare family."
  },

  venue: {
    eyebrow: "WHEN & WHERE",
    heading: "Wedding Details",

    subtext:
      "Tuesday, 2 February 2027 · 12:11 PM · Latur, Maharashtra",

    name: "Manohar Palace Mangal Karyalay",

    addressLine1:
      "Bypass Road, Near Podar School,",

    addressLine2:
      "Latur, Maharashtra, India.",

    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Manohar+Palace+Mangal+Karyalay+Bypass+Road+Near+Podar+School+Latur+Maharashtra",

    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Manohar+Palace+Mangal+Karyalay+Latur+Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  gallery: {
    heroLeft: {
      src: "",
      alt: "Omkar and Neha — couple photograph",
      caption: "Two Hearts, One Journey"
    },

    heroCenter: {
      src: "",
      alt: "Omkar and Neha — wedding photograph",
      caption: "A Beautiful Beginning"
    },

    heroRight: {
      src: "",
      alt: "Omkar and Neha — couple photograph",
      caption: "Together Forever"
    },

    footerPolaroidLeft: {
      src: "",
      alt: "Omkar and Neha — portrait",
      grayscale: true
    },

    footerPolaroidRight: {
      src: "",
      alt: "Omkar and Neha — portrait",
      grayscale: false
    }
  },

  story: {
    eyebrow: "A GLIMPSE OF OUR JOURNEY",
    heading: "Our Story",

    subtext:
      "A new chapter begins, surrounded by the love and blessings of our families.",

    // Add real couple photographs and confirmed story details later.
    chapters: []
  },

  subEvents: [
    {
      id: "haldi-devkarya",
      enabled: true,
      name: "Haldi & Devkarya",
      date: "Monday, 1 February 2027",
      time: "Evening",
      note:
        "The Haldi and Devkarya ceremonies will take place at the wedding venue."
    },

    {
      id: "wedding-main",
      enabled: true,
      name: "Wedding Ceremony",
      date: "Tuesday, 2 February 2027",
      time: "12:11 PM",
      note:
        "Join us at the auspicious wedding muhurat and bless Omkar and Neha."
    }
  ],

  invitation: {
    traditionalCalendarDate:
      "Pausha Shukla 11, Shaka 1948",

    weddingDay:
      "Tuesday",

    weddingTime:
      "12:11 PM",

    translatedMessage:
      "The wedding ceremony has been arranged for Tuesday, 2 February 2027, at 12:11 PM, at the auspicious muhurat. We humbly request you to attend this joyful occasion and bless the bride and groom.",

    familyMessage:
      "Like the petals of a flower joining together to create a beautiful bloom, may the newlyweds' lives be filled with happiness, love and togetherness.",

    giftNote:
      "Kindly note: Gifts are respectfully not expected."
  },

  welcomeCommittee: [
    "Mr. Dattu Vinayak Khotre",
    "Mr. Gangadhar Shivraj Ghugare",
    "Mr. Nagnath Kilve",
    "Mr. Ravi Gaikwad"
  ],

  eventCoordinators: [
    "Mr. Somnath Khotre",
    "Mr. Aditya Kanade",
    "Mr. Shubham Umbare",
    "Mr. Piyush Ghugare",
    "Mr. Tanmay Lamture",
    "Mr. Gajanan Umbare"
  ],

  footer: {
    heading: "With Love & Gratitude",

    blessingQuote:
      "May the journey of Omkar and Neha be filled with endless love, mutual respect, happiness and togetherness. Your presence and blessings are the most precious gifts.",

    replayButtonLabel: "REPLAY WELCOME",

    footerCreditLine:
      "OMKAR WEDS NEHA · WITH WARM REGARDS: THE GHUGARE FAMILY",

    designerCredit: ""
  },

  audio: {
    src: "",
    volume: 0.35,
    fallbackSynthChimes: false
  },

  optionalRsvp: {
    enabled: false,
    whatsappNumber: "96894 85568",

    prefillMessage:
      "Namaste! We are delighted to attend Omkar and Neha's wedding on 2 February 2027."
  }
};

export default weddingData;
