/**
 * Centralized Wedding Data Configuration — Omkar Weds Neha
 * Single source of truth for English & Marathi content, dates, venue, hero photo, and audio.
 *
 * Verified directly against the printed Marathi wedding invitation card:
 *   WhatsApp Image 2026-12-20 at 07.28.19.jpeg
 *
 * Scoped Spelling Rules:
 *  - Omkar's English surname ONLY: "Ghugre"
 *  - All other family members' surname stays: "Ghugare"
 *  - Inviter (निमंत्रक): "Chandrashekhar Shivraj Ghugare" / "चंद्रशेखर शिवराज घुगरे"
 */

export const weddingData = {
  theme: {
    activePalette: "pushkar-lotus-blush",
    showPaletteSwitcher: true,
    availablePalettes: [
      { key: "jaipur-rose-coral", label: "Jaipur Rose", labelMr: "जयपूर रोझ", swatch: "#D15366" },
      { key: "udaipur-marigold", label: "Udaipur Marigold", labelMr: "उदयपूर झेंडू", swatch: "#E08728" },
      { key: "pushkar-lotus-blush", label: "Pushkar Blush", labelMr: "पुष्कर ब्लश", swatch: "#DF93A4" },
      { key: "jodhpur-sage-palace", label: "Jodhpur Sage", labelMr: "जोधपूर सेज", swatch: "#4D887A" }
    ],
    enablePetals: true,
    enableButterflies: true,
    enableGoldSparkles: true,
    enableScratchReveal: true,
    enableAmbientMusic: true,
    petalDensity: "low"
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
      "With the blessings of our elders, the Ghugare and Pokharkar families cordially invite you to celebrate the wedding ceremony of Omkar Ghugre and Neha Pokharkar on Tuesday, 2 February 2027, at 12:11 PM at Gajraj Palace Mangal Karyalay, Latur, Maharashtra."
  },

  couple: {
    groomPrefix: "Chi.",
    groomFirstName: "Omkar",
    groomFullName: "Omkar Ghugre",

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
      name: "Chandrashekhar Shivraj Ghugare",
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

  /** Single framed couple photograph (converted upright from "fianl single photo at top .jpeg") */
  gallery: {
    heroSingle: {
      src: "/images/couple-hero.jpg",
      alt: "Omkar Ghugre and Neha Pokharkar seated together under a floral Better Together arch",
      caption: "Better Together"
    }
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
      "Namaste! We are delighted to attend Omkar Ghugre and Neha's wedding on 2 February 2027."
  },

  /**
   * Authentic Marathi Patrika Content — Sourced directly from:
   *   WhatsApp Image 2026-12-20 at 07.28.19.jpeg
   * Override applied: निमंत्रक = चंद्रशेखर शिवराज घुगरे
   */
  mr: {
    nav: {
      welcome: "स्वागत",
      openMenu: "मेनू उघडा",
      closeMenu: "मेनू बंद करा",
      paletteHeading: "रंगसंगती",
      links: {
        hero: "मुख्य पान",
        saveTheDate: "मंगल तारीख",
        invitation: "निमंत्रणपत्रिका",
        families: "दोन्ही परिवार",
        venue: "सोहळा व स्थळ",
        gratitude: "सस्नेह आभार"
      },
      musicOn: "संगीत सुरू करा",
      musicOff: "संगीत बंद करा"
    },
    welcome: {
      eyebrow: "शुभविवाह निमंत्रण",
      groomPrefix: "वर चि.",
      groomFirstName: "ओंकार",
      bridePrefix: "वधू चि. सौ. कां.",
      brideFirstName: "नेहा",
      connectorWord: "शुभविवाह",
      dateLine: "मंगळवार, दि. ०२ फेब्रुवारी २०२७",
      timeLine: "दुपारी १२:११ वा.",
      tapToOpen: "निमंत्रण उघडण्यासाठी टॅप करा"
    },
    hero: {
      eyebrow: "॥ शुभविवाह सोहळा ॥",
      groomFullName: "ओंकार घुगरे",
      brideFullName: "नेहा पोखरकर",
      photoCaption: "एक सुंदर सुरुवात",
      quote: "सप्तपदीची सात पाऊले, गुंफल्या नात्याच्या गाठी — यायलाच हवंय तुम्हाला वधू-वरांना शुभाशीर्वाद देण्यासाठी!",
      scrollDown: "पुढे पाहण्यासाठी खाली स्क्रोल करा"
    },
    scratch: {
      eyebrow: "मंगल तारीख",
      heading: "एक खास शुभ दिवस आपली वाट पाहत आहे",
      subtextUnrevealed: "विवाहाची मंगल तारीख पाहण्यासाठी सुवर्ण आवरण हळूवार घासा...",
      subtextRevealed: "कृपया या आनंदमय प्रसंगी आपल्या उपस्थितीची नोंद ठेवा.",
      foilLine1: "तारीख पाहण्यासाठी येथे घासा",
      foilLine2: "शुभविवाह दिनांक",
      revealButton: "तारीख पहा",
      marriedBadge: "॥ शुभविवाह सोहळा ॥",
      dateText: "मंगळवार, दि. ०२ फेब्रुवारी २०२७",
      timeText: "दुपारी १२:११ वा.",
      traditionalDate: "मिती पौष कृ. ११, शके १९४८",
      addToCalendar: "कॅलेंडरमध्ये जतन करा",
      calendarSaved: "कॅलेंडर नोंद जतन झाली",
      googleCalendar: "गुगल कॅलेंडरमध्ये जोडा",
      countdownDone: "शुभविवाह सोहळा आनंदाने साजरा होत आहे!",
      units: {
        days: "दिवस",
        hours: "तास",
        minutes: "मिनिटे",
        seconds: "सेकंद"
      }
    },
    invitation: {
      invocationLines: [
        "॥ श्री गजानन प्रसन्न ॥",
        "॥ श्री तुळजाभवानी प्रसन्न ॥",
        "॥ श्री शिव प्रसन्न ॥"
      ],
      eyebrow: "सस्नेह निमंत्रण",
      title: "शुभविवाह निमंत्रणपत्रिका",
      body: "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥ स.न.वि.वि., आमचे घरी श्री दरीअप्पा कृपेकरून शुभविवाह सोहळा योजिलेला आहे.",
      note: "आपण या शुभमंगल प्रसंगी सहकुटुंब-सहपरिवार उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
      giftNote: "कृपया, आहेर स्वीकारला जाणार नाही.",
      groomRole: "वर चि.",
      brideRole: "वधू चि. सौ. कां.",
      muhuratLabel: "शुभमुहूर्त",
      warmRegards: "आपले विनीत : घुगरे परिवार",
      inviterLabel: "निमंत्रक : चंद्रशेखर शिवराज घुगरे"
    },
    families: {
      eyebrow: "दोन्ही परिवारांचे आशीर्वाद",
      heading: "दोन परिवार, एक सुंदर नाते",
      groomFamilyLabel: "वर पक्ष",
      groomLineage:
        "कै. गंगाबाई व कै. शिवराज ईराप्पा घुगरे यांचा नातू आणि सौ. आशा व श्री. चंद्रशेखर शिवराज घुगरे यांचे सुपुत्र.",
      groomResidence: "रा. धाराशिव, ह.मु. लातूर",
      brideFamilyLabel: "वधू पक्ष",
      brideLineage:
        "कै. साखरुबाई व कै. शंकरअप्पा पोखरकर यांची नात आणि सौ. कुसुम व श्री. रामलिंगअप्पा पोखरकर यांची सुकन्या.",
      brideResidence: "रा. अंबाजोगाई",
      showDirectory: "संपूर्ण परिवार व स्वागतोत्सुक पहा",
      hideDirectory: "परिवार यादी लपवा",
      extendedHeading: "आपले विनीत",
      extendedFamily: [
        "सौ. सुनिता - श्री. अनिल लिंबराज घुगरे",
        "सौ. आशा - श्री. चंद्रशेखर शिवराज घुगरे",
        "सौ. निता - श्री. संजय लिंबराज घुगरे",
        "सौ. विद्या - श्री. गंगाधर शिवराज घुगरे",
        "सौ. भावना - श्री. सुशिल सुभाष घुगरे",
        "सौ. प्रेरणा - श्री. सुधिर सुभाष घुगरे",
        "सौ. सिमा - श्री. सुशांत सुभाष घुगरे",
        "सौ. प्रांजली - श्री. संदीप अनिल घुगरे",
        "गं. भा. रत्नमाला सुभाष घुगरे"
      ],
      familyChildren: "चि. सुरज, पियुष, शौर्य, क्षितिज व समस्त घुगरे परिवार.",
      committeeHeading: "स्वागतोत्सुक",
      welcomeCommittee: [
        "श्री. दगडू विनायक खोचरे",
        "श्री. गंगाधर शिवराज घुगरे",
        "श्री. नागनाथ किलचे",
        "श्री. रवि गारुळे"
      ],
      coordinatorsHeading: "कार्यवाहक",
      eventCoordinators: [
        "सोमनाथ खोचरे",
        "आदित्य कानडे",
        "शुभम उंबरे",
        "पियुष घुगरे",
        "तन्मय लामतुरे",
        "गजानन उंबरे"
      ]
    },
    venue: {
      eyebrow: "कधी व कुठे",
      heading: "विवाह सोहळा व स्थळ",
      subtext: "मंगळवार, दि. ०२ फेब्रुवारी २०२७ · दुपारी १२:११ वा. · लातूर",
      dateTitle: "विवाह दिनांक",
      timeTitle: "शुभमुहूर्त वेळ",
      timeNote: "आपली उपस्थिती व शुभाशीर्वाद हीच आमची अनमोल भेट",
      venueTitle: "विवाहस्थळ",
      venueName: "गजराज पॅलेस मंगल कार्यालय",
      venueAddress: "बायपास रोड, पोदार शाळेजवळ, लातूर, महाराष्ट्र.",
      getDirections: "दिशा मिळवा",
      openInMaps: "गुगल नकाशात पहा",
      subEvents: [
        {
          id: "haldi-devkarya",
          name: "हळदी व देवकार्य",
          date: "सोमवार, दि. ०१/०२/२०२७",
          time: "सायंकाळी",
          note: "विवाहस्थळी मंगलमय वातावरणात संपन्न होईल."
        },
        {
          id: "wedding-main",
          name: "शुभविवाह",
          date: "मंगळवार, दि. ०२/०२/२०२७",
          time: "दुपारी १२:११ वा.",
          note: "या शुभमुहूर्तावर उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत."
        }
      ]
    },
    footer: {
      heading: "सस्नेह आभार",
      blessingQuote:
        "हीच विनंती आपणांस घुगरे परिवाराची — वधू-वरांच्या सुखसमृद्ध सहजीवनासाठी आपली उपस्थिती व शुभाशीर्वाद हीच आमच्यासाठी सर्वात मोलाची भेट आहे.",
      coupleLine: "ओंकार ♥ नेहा",
      dateLine: "मंगळवार, दि. ०२ फेब्रुवारी २०२७ • दुपारी १२:११ वा.",
      rsvpButton: "व्हॉट्सॲपवर उपस्थिती कळवा",
      replayButton: "स्वागत पुन्हा पहा",
      creditLine: "शुभविवाह सोहळा · आपले विनीत : घुगरे परिवार"
    }
  }
};

export default weddingData;
