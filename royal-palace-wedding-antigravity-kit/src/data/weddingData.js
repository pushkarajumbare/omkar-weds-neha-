/**
 * Centralized Wedding Data Configuration
 * --------------------------------------
 * Update ONLY this file to personalize names, families, dates, venues,
 * story chapters, gallery photos, music, and active color palette.
 */
export const weddingData = {
  "_instructions": "Edit the values below with your actual wedding details. All UI sections, countdown, Google Calendar/.ics download, Google Maps directions, and animations read from this file automatically.",
  "theme": {
    "activePalette": "jaipur-rose-coral",
    "showPaletteSwitcher": true,
    "availablePalettes": [
      "jaipur-rose-coral",
      "udaipur-marigold",
      "pushkar-lotus-blush",
      "jodhpur-sage-palace"
    ],
    "enablePetals": true,
    "enableButterflies": true,
    "enableGoldSparkles": true,
    "enableScratchReveal": true,
    "enableAmbientMusic": true,
    "petalDensity": "medium"
  },
  "event": {
    "eyebrow": "WEDDING CEREMONY",
    "dateISO": "2026-12-30T18:31:00+05:30",
    "displayDate": "Wednesday, 30 December 2026",
    "displayTime": "6:31 PM",
    "auspiciousTimeLabel": "Auspicious Time",
    "durationHours": 4,
    "calendarTitle": "Ashish weds Shweta — Wedding Ceremony",
    "calendarDescription": "With the blessings of our elders, The Pote Family cordially invites you to celebrate the wedding ceremony of MR. Ashish Pote and Miss Shweta Pingale."
  },
  "couple": {
    "groomPrefix": "MR.",
    "groomFirstName": "Ashish",
    "groomFullName": "Ashish Pote",
    "bridePrefix": "Miss",
    "brideFirstName": "Shweta",
    "brideFullName": "Shweta Pingale",
    "connectorWord": "weds",
    "heroQuote": "Two hearts united by love, blessed by elders, and celebrated with joy.",
    "coupleEmail": "",
    "contactPhone": ""
  },
  "families": {
    "hostFamilyName": "The Pote Family",
    "invitationTitle": "Cordial Invitation",
    "invitationBody": "With the blessings of our elders, the Pote family cordially invites all relatives, friends and well-wishers to celebrate the beautiful wedding ceremony of MR. Ashish and Miss Shweta.",
    "invitationNote": "Your gracious presence and blessings will make this occasion even more special.",
    "blessingsEyebrow": "TWO FAMILIES, ONE BEAUTIFUL UNION",
    "blessingsHeading": "With Blessings From Both Families",
    "groomSide": {
      "label": "THE GROOM",
      "familyLabel": "GROOM'S FAMILY",
      "lineage": "Grandson of Shri. Shivaji Bhikaji Pote, and eldest son of Smt. Vrushali and Shri. Navnath Shivaji Pote.",
      "residence": "Pimpri Pendhar, Tal. Junnar, Dist. Pune."
    },
    "brideSide": {
      "label": "THE BRIDE",
      "familyLabel": "BRIDE'S FAMILY",
      "lineage": "Granddaughter of the late Karbhari Govind Pingale, and youngest (dear) daughter of Smt. Aruna and the late Chandrakant Karbhari Pingale.",
      "residence": "Rajuri, Tal. Junnar, Dist. Pune."
    }
  },
  "venue": {
    "eyebrow": "WHEN & WHERE",
    "heading": "Wedding Details",
    "subtext": "Wedding Ceremony • We look forward to celebrating with you.",
    "name": "Sailila Garden Mangal Karyalay",
    "addressLine1": "Pune - Nashik Road, Alephata,",
    "addressLine2": "Tal. Junnar, Dist. Pune 412411",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Sailila+Garden+Mangal+Karyalay+Alephata+Pune+412411",
    "googleMapsEmbedUrl": "https://maps.google.com/maps?q=Sailila+Garden+Mangal+Karyalay+Alephata+Pune+412411&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },
  "gallery": {
    "heroLeft": {
      "src": "/images/hero-left.jpg",
      "alt": "Couple portrait facing each other",
      "caption": "Two Hearts Aligned"
    },
    "heroCenter": {
      "src": "/images/hero-center.jpg",
      "alt": "Couple celebrating under a shower of rose petals",
      "caption": "Shower of Rose Petals"
    },
    "heroRight": {
      "src": "/images/hero-right.jpg",
      "alt": "Couple smiling hand in hand",
      "caption": "Hand in Hand"
    },
    "footerPolaroidLeft": {
      "src": "/images/footer-left.jpg",
      "alt": "Black and white heritage portrait of the couple",
      "grayscale": true
    },
    "footerPolaroidRight": {
      "src": "/images/footer-right.jpg",
      "alt": "Romantic outdoor couple portrait",
      "grayscale": false
    }
  },
  "story": {
    "eyebrow": "A GLIMPSE OF OUR JOURNEY",
    "heading": "Our Story",
    "subtext": "Every photograph holds a cherished moment, a gentle smile, and a memory kept forever.",
    "chapters": [
      {
        "id": "chapter-1",
        "label": "CHAPTER ONE",
        "title": "First Steps Together",
        "description": "Barefoot along a quiet garden pathway, walking forward side by side with effortless grace and laughter.",
        "image": "/images/story-1.jpg",
        "side": "left"
      },
      {
        "id": "chapter-2",
        "label": "CHAPTER TWO",
        "title": "Gentle Gestures",
        "description": "Quiet smiles and shared glances that turned simple afternoons into memories kept forever.",
        "image": "/images/story-2.jpg",
        "side": "right"
      }
    ]
  },
  "subEvents": [
    {
      "id": "wedding-main",
      "enabled": true,
      "name": "Wedding Ceremony",
      "date": "Wednesday, 30 December 2026",
      "time": "6:31 PM",
      "note": "Please join us with your warm wishes & blessings"
    }
  ],
  "footer": {
    "heading": "With Love & Gratitude",
    "blessingQuote": "May this sacred union always blossom with love, trust, and endless happiness. Your gracious presence and heartfelt blessings are the greatest gifts we could ever ask for.",
    "replayButtonLabel": "REPLAY WELCOME",
    "footerCreditLine": "WEDDING CEREMONY • WITH WARM REGARDS: THE POTE FAMILY",
    "designerCredit": "Designed by @your_handle"
  },
  "audio": {
    "src": "/audio/wedding-theme.mp3",
    "volume": 0.35,
    "fallbackSynthChimes": true
  },
  "optionalRsvp": {
    "enabled": false,
    "whatsappNumber": "",
    "prefillMessage": "Namaste! We are delighted to attend Ashish & Shweta's wedding on 30 December 2026."
  }
};

export default weddingData;
