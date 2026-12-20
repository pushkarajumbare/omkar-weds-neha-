import type { Language, GalleryCategory } from '../config/weddingConfig';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    home: string;
    saveTheDate: string;
    invitation: string;
    couple: string;
    families: string;
    story: string;
    gallery: string;
    events: string;
    venue: string;
    rsvp: string;
    replayWelcome: string;
  };
  welcome: {
    eyebrow: string;
    weddingTitle: string;
    wedsWord: string;
    openButton: string;
    openingLabel: string;
    tapSealHint: string;
    ariaLabel: string;
  };
  hero: {
    eyebrow: string;
    wedsWord: string;
    tagline: string;
    scrollDown: string;
  };
  saveTheDate: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    badge: string;
    scratchTitle: string;
    scratchHint: string;
    revealButton: string;
    revealedSubtitle: string;
    addToCalendar: string;
    downloadIcs: string;
    googleCalendar: string;
    calendarDownloaded: string;
    shareInvitation: string;
    linkCopied: string;
    shareFailed: string;
  };
  countdown: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    timezoneNote: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    todayTitle: string;
    todayMessage: string;
    passedTitle: string;
    passedMessage: string;
    daysSinceLabel: string;
  };
  invitation: {
    groomRole: string;
    brideRole: string;
    dateLabel: string;
    cityLabel: string;
    muhuratLabel: string;
  };
  couple: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    groomLabel: string;
    brideLabel: string;
    portraitCaption: string;
  };
  families: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    groomFamilyTag: string;
    brideFamilyTag: string;
    parentsLabel: string;
    residenceLabel: string;
    blessingNote: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    chapterLabel: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allFilter: string;
    categories: Record<GalleryCategory, string>;
    emptyHeadline: string;
    emptyMessage: string;
    frameLabels: [string, string, string];
    openPhoto: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    photoCounter: string;
  };
  ceremony: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    dateTitle: string;
    dayLabel: string;
    muhuratTitle: string;
    timeTitle: string;
    locationTitle: string;
    noteLabel: string;
    awaitingScheduleNote: string;
    addToCalendar: string;
  };
  events: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    confirmedLabel: string;
    addToCalendar: string;
    shareEvent: string;
    eventShared: string;
    moreCelebrationsNote: string;
    timeLabel: string;
    venueLabel: string;
  };
  venue: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cityHeading: string;
    cityOnlyNote: string;
    getDirections: string;
    openMap: string;
    addressLabel: string;
    arrivalNoteLabel: string;
    mapTitle: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    awaitingContactHeading: string;
    awaitingContactMessage: string;
    replyByLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    guestsLabel: string;
    attendanceLabel: string;
    attendingYes: string;
    attendingNo: string;
    contactLabel: string;
    contactPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitWhatsApp: string;
    submitEndpoint: string;
    callHost: string;
    emailHost: string;
    contactPersonLabel: string;
    validationName: string;
    sentSuccess: string;
    sentError: string;
    decreaseGuests: string;
    increaseGuests: string;
    whatsappGreeting: string;
    whatsappAttending: string;
    whatsappDeclining: string;
    whatsappGuestCount: string;
    whatsappContact: string;
    whatsappMessage: string;
  };
  music: {
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    playingStatus: string;
    pausedStatus: string;
    mutedStatus: string;
  };
  closing: {
    eyebrow: string;
    replayWelcome: string;
    backToTop: string;
    shareButton: string;
    footerNote: string;
  };
  calendar: {
    eventTitle: string;
    eventDescription: string;
    allDayNote: string;
  };
  share: {
    title: string;
    bodyTemplate: string;
    eventBodyTemplate: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      title: 'Omkar Weds Neha | 2 February 2027 · Latur, Maharashtra',
      description:
        'Digital wedding invitation for Omkar Ghugare and Neha Pokharkar — Tuesday, 2 February 2027, Latur, Maharashtra.',
    },
    nav: {
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
      home: 'Home',
      saveTheDate: 'Save the Date',
      invitation: 'Invitation',
      couple: 'Couple',
      families: 'Families',
      story: 'Our Story',
      gallery: 'Gallery',
      events: 'Events',
      venue: 'Venue',
      rsvp: 'RSVP',
      replayWelcome: 'Replay Welcome',
    },
    welcome: {
      eyebrow: 'Wedding Invitation',
      weddingTitle: 'Omkar Weds Neha',
      wedsWord: 'Weds',
      openButton: 'Open Invitation',
      openingLabel: 'Opening your invitation…',
      tapSealHint: 'Tap the seal or button to open',
      ariaLabel: 'Wedding invitation welcome screen',
    },
    hero: {
      eyebrow: 'Shubh Vivah · Wedding Ceremony',
      wedsWord: 'weds',
      tagline: 'Two lives, one joyful journey, blessed by love and cherished elders.',
      scrollDown: 'Scroll to explore',
    },
    saveTheDate: {
      eyebrow: 'Save the Date',
      heading: 'A Special Date Awaits You',
      subtitle: 'Gently reveal the day we begin our forever together.',
      badge: 'Save the Date',
      scratchTitle: 'Scratch to Reveal Our Date',
      scratchHint: 'Drag your finger or cursor across the golden foil',
      revealButton: 'Reveal Date',
      revealedSubtitle: 'Kindly save this date to celebrate with us.',
      addToCalendar: 'Add to Calendar',
      downloadIcs: 'Download Calendar File (.ics)',
      googleCalendar: 'Open Google Calendar',
      calendarDownloaded: 'Calendar invitation saved.',
      shareInvitation: 'Share Invitation',
      linkCopied: 'Invitation details and link copied.',
      shareFailed: 'Unable to copy automatically. Please copy the link from your browser.',
    },
    countdown: {
      eyebrow: 'Counting the Moments',
      heading: 'Until Our Celebration',
      subtitle: 'Every heartbeat brings us closer to celebrating together in Latur.',
      timezoneNote: 'India Standard Time (IST · Asia/Kolkata)',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      todayTitle: 'Today Is Our Wedding Day',
      todayMessage: 'We are filled with joy and gratitude as we welcome you to our celebration.',
      passedTitle: 'Celebrating Forever Together',
      passedMessage: 'Thank you for your warmth, love, and heartfelt blessings on our special day.',
      daysSinceLabel: 'Days of togetherness',
    },
    invitation: {
      groomRole: 'The Groom',
      brideRole: 'The Bride',
      dateLabel: 'Wedding Date',
      cityLabel: 'Location',
      muhuratLabel: 'Muhurat',
    },
    couple: {
      eyebrow: 'Bride & Groom',
      heading: 'Together in Joy',
      subtitle: 'Introducing the two hearts at the center of this celebration.',
      groomLabel: 'The Groom',
      brideLabel: 'The Bride',
      portraitCaption: 'Omkar & Neha',
    },
    families: {
      eyebrow: 'With Warm Blessings',
      heading: 'Two Families, One Union',
      subtitle: 'United in joy, tradition, and heartfelt affection.',
      groomFamilyTag: "Groom's Family",
      brideFamilyTag: "Bride's Family",
      parentsLabel: 'Parents',
      residenceLabel: 'Residence',
      blessingNote: 'Your presence and blessings are our greatest treasure.',
    },
    story: {
      eyebrow: 'Our Journey',
      heading: 'Our Story',
      subtitle: 'Cherished chapters along the road to forever.',
      chapterLabel: 'Chapter',
    },
    gallery: {
      eyebrow: 'Captured Moments',
      heading: 'Photo Gallery',
      subtitle: 'A curated keepsake of portraits, smiles, and cherished celebrations.',
      allFilter: 'All',
      categories: {
        couple: 'Couple',
        groom: 'Groom',
        bride: 'Bride',
        family: 'Family',
        prewedding: 'Pre-Wedding',
        engagement: 'Engagement',
        memories: 'Memories',
      },
      emptyHeadline: 'Our Keepsake Album',
      emptyMessage: 'Portraits, family memories, and celebration moments will be gathered right here.',
      frameLabels: ['Couple Portraits', 'Family Moments', 'Celebration Memories'],
      openPhoto: 'Open photograph',
      closeLightbox: 'Close photo viewer',
      previousPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
      photoCounter: '{current} / {total}',
    },
    ceremony: {
      eyebrow: 'When We Gather',
      heading: 'Wedding Date & Muhurat',
      subtitle: 'Confirmed date for the auspicious wedding celebration.',
      dateTitle: 'Wedding Date',
      dayLabel: 'Day',
      muhuratTitle: 'Auspicious Muhurat',
      timeTitle: 'Ceremony Time',
      locationTitle: 'City',
      noteLabel: 'Note',
      awaitingScheduleNote: 'Exact muhurat and ceremony timings will be shared along with the venue details.',
      addToCalendar: 'Save Date to Calendar',
    },
    events: {
      eyebrow: 'Schedule of Celebrations',
      heading: 'Wedding Events',
      subtitle: 'Confirmed gatherings as we celebrate together.',
      confirmedLabel: 'Confirmed',
      addToCalendar: 'Add to Calendar',
      shareEvent: 'Share Event',
      eventShared: 'Event details copied.',
      moreCelebrationsNote: 'Additional family ceremonies and timings will appear here once finalized.',
      timeLabel: 'Time',
      venueLabel: 'Venue',
    },
    venue: {
      eyebrow: 'Where We Celebrate',
      heading: 'Wedding Venue',
      subtitle: 'Welcoming our loved ones to Latur, Maharashtra.',
      cityHeading: 'Latur, Maharashtra, India',
      cityOnlyNote: 'The wedding will be celebrated in Latur, Maharashtra. Exact hall details and directions will be shared once confirmed.',
      getDirections: 'Get Directions',
      openMap: 'Open in Google Maps',
      addressLabel: 'Address',
      arrivalNoteLabel: 'Arrival Note',
      mapTitle: 'Wedding venue map location',
    },
    rsvp: {
      eyebrow: 'Respond Kindly',
      heading: 'RSVP',
      subtitle: 'We would be honored to celebrate with you and your family.',
      awaitingContactHeading: 'Your Presence Is Our Honor',
      awaitingContactMessage:
        'We look forward to welcoming you in Latur on 2 February 2027. Direct RSVP contact details will be shared with our formal invitation.',
      replyByLabel: 'Kindly respond by',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      guestsLabel: 'Number of Guests',
      attendanceLabel: 'Will you be attending?',
      attendingYes: 'Joyfully Attending',
      attendingNo: 'Unable to Attend',
      contactLabel: 'Phone or Email (Optional)',
      contactPlaceholder: 'Your contact number or email',
      messageLabel: 'Warm Wishes / Note (Optional)',
      messagePlaceholder: 'Share a blessing or note for the couple',
      submitWhatsApp: 'Send RSVP on WhatsApp',
      submitEndpoint: 'Confirm RSVP',
      callHost: 'Call Host',
      emailHost: 'Send Email',
      contactPersonLabel: 'RSVP Contact',
      validationName: 'Please enter your name before sending your response.',
      sentSuccess: 'Thank you for your warm response!',
      sentError: 'Could not send your response right now. Please try again.',
      decreaseGuests: 'Decrease guest count',
      increaseGuests: 'Increase guest count',
      whatsappGreeting: 'Hello! Here is my RSVP for Omkar Weds Neha (2 February 2027):',
      whatsappAttending: 'Status: Joyfully Attending',
      whatsappDeclining: 'Status: Unable to Attend',
      whatsappGuestCount: 'Guests',
      whatsappContact: 'Contact',
      whatsappMessage: 'Wishes',
    },
    music: {
      play: 'Play background music',
      pause: 'Pause background music',
      mute: 'Mute music',
      unmute: 'Unmute music',
      playingStatus: 'Music Playing',
      pausedStatus: 'Music Paused',
      mutedStatus: 'Music Muted',
    },
    closing: {
      eyebrow: 'Forever Begins Here',
      replayWelcome: 'Replay Welcome',
      backToTop: 'Back to Top',
      shareButton: 'Share Invitation',
      footerNote: 'Omkar Ghugare & Neha Pokharkar · Shubh Vivah · 2027',
    },
    calendar: {
      eventTitle: 'Omkar Weds Neha — Wedding Celebration',
      eventDescription:
        'Wedding invitation for Omkar Ghugare and Neha Pokharkar on Tuesday, 2 February 2027 in Latur, Maharashtra, India.',
      allDayNote: 'Exact ceremony timings and venue details will follow.',
    },
    share: {
      title: 'Omkar Weds Neha — Wedding Invitation',
      bodyTemplate:
        'You are warmly invited to celebrate the wedding of Omkar Ghugare & Neha Pokharkar (Omkar Weds Neha) on Tuesday, 2 February 2027 in Latur, Maharashtra.',
      eventBodyTemplate: '{title} — Omkar Weds Neha\n{date}{time}{venue}',
    },
  },
  mr: {
    meta: {
      title: 'ओंकार आणि नेहा | २ फेब्रुवारी २०२७ · लातूर, महाराष्ट्र',
      description:
        'ओंकार घुगरे आणि नेहा पोखरकर यांचा डिजिटल शुभ विवाह निमंत्रण सोहळा — मंगळवार, २ फेब्रुवारी २०२७, लातूर, महाराष्ट्र.',
    },
    nav: {
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      languageLabel: 'भाषा निवडा',
      home: 'मुख्य पान',
      saveTheDate: 'तारीख जतन करा',
      invitation: 'निमंत्रण',
      couple: 'वर-वधू',
      families: 'परिवार',
      story: 'आमचा प्रवास',
      gallery: 'छायाचित्रे',
      events: 'सोहळे',
      venue: 'ठिकाण',
      rsvp: 'उपस्थिती',
      replayWelcome: 'प्रस्तावना पुन्हा पहा',
    },
    welcome: {
      eyebrow: 'शुभ विवाह निमंत्रण',
      weddingTitle: 'ओंकार आणि नेहा',
      wedsWord: 'शुभ विवाह',
      openButton: 'निमंत्रण उघडा',
      openingLabel: 'निमंत्रण उघडत आहे…',
      tapSealHint: 'निमंत्रण पाहण्यासाठी मोहोर किंवा बटणावर स्पर्श करा',
      ariaLabel: 'विवाह निमंत्रण स्वागत पडदा',
    },
    hero: {
      eyebrow: 'शुभ विवाह सोहळा',
      wedsWord: 'आणि',
      tagline: 'प्रेम, विश्वास आणि वडीलधाऱ्यांच्या शुभाशीर्वादाने सजलेले एक सुंदर सहजीवन.',
      scrollDown: 'खाली पहा',
    },
    saveTheDate: {
      eyebrow: 'मंगल तारीख',
      heading: 'एक खास दिवस आपली वाट पाहत आहे',
      subtitle: 'आमच्या शुभ विवाहाची तारीख पाहण्यासाठी सुवर्ण आवरण हळूवार घासा.',
      badge: 'तारीख जतन करा',
      scratchTitle: 'तारीख पाहण्यासाठी येथे घासा',
      scratchHint: 'आपल्या बोटाने किंवा कर्सरने सुवर्ण कार्डावर हळूवार फिरवा',
      revealButton: 'तारीख पहा',
      revealedSubtitle: 'कृपया आपल्या उपस्थितीसाठी ही तारीख राखीव ठेवा.',
      addToCalendar: 'कॅलेंडरमध्ये जतन करा',
      downloadIcs: 'कॅलेंडर फाईल डाउनलोड करा (.ics)',
      googleCalendar: 'गुगल कॅलेंडरमध्ये उघडा',
      calendarDownloaded: 'कॅलेंडर नोंद जतन झाली आहे.',
      shareInvitation: 'निमंत्रण शेअर करा',
      linkCopied: 'निमंत्रण संदेश आणि लिंक कॉपी झाली आहे.',
      shareFailed: 'लिंक आपोआप कॉपी होऊ शकली नाही. कृपया ब्राउझरमधून कॉपी करा.',
    },
    countdown: {
      eyebrow: 'आनंदमय प्रतीक्षा',
      heading: 'शुभ दिवसाची उलटगणना',
      subtitle: 'लातूर येथे एकत्र येऊन आनंद साजरा करण्यास आता काहीच क्षण शिल्लक आहेत.',
      timezoneNote: 'भारतीय प्रमाणवेळ (IST · Asia/Kolkata)',
      days: 'दिवस',
      hours: 'तास',
      minutes: 'मिनिटे',
      seconds: 'सेकंद',
      todayTitle: 'आज शुभ विवाह सोहळा आहे',
      todayMessage: 'या मंगलप्रसंगी आपले मनापासून स्वागत आहे. आपल्या आशीर्वादाने हा दिवस अविस्मरणीय ठरेल.',
      passedTitle: 'आनंदी सहजीवनाची सुरुवात',
      passedMessage: 'आमच्या शुभ विवाह सोहळ्याला आपले प्रेम आणि शुभाशीर्वाद दिल्याबद्दल मनःपूर्वक आभार.',
      daysSinceLabel: 'सहजीवनाचे आनंदी दिवस',
    },
    invitation: {
      groomRole: 'वर',
      brideRole: 'वधू',
      dateLabel: 'विवाह तारीख',
      cityLabel: 'ठिकाण',
      muhuratLabel: 'शुभ मुहूर्त',
    },
    couple: {
      eyebrow: 'वर व वधू',
      heading: 'प्रेमाची सुंदर गाठ',
      subtitle: 'या मंगल सोहळ्यातील दोन हृदयांचा परिचय.',
      groomLabel: 'वर',
      brideLabel: 'वधू',
      portraitCaption: 'ओंकार आणि नेहा',
    },
    families: {
      eyebrow: 'सस्नेह आशीर्वाद',
      heading: 'दोन परिवार, एक सुंदर नाते',
      subtitle: 'आनंद, संस्कार आणि आपुलकीने जोडले गेलेले परिवार.',
      groomFamilyTag: 'वराचा परिवार',
      brideFamilyTag: 'वधूचा परिवार',
      parentsLabel: 'आई-वडील',
      residenceLabel: 'राहण्याचे ठिकाण',
      blessingNote: 'आपली उपस्थिती आणि आशीर्वाद हेच आमचे खरे वैभव आहे.',
    },
    story: {
      eyebrow: 'आमच्या आठवणी',
      heading: 'आमचा प्रवास',
      subtitle: 'एकत्र चाललेल्या वाटेवरील काही खास टप्पे.',
      chapterLabel: 'पर्व',
    },
    gallery: {
      eyebrow: 'सुंदर क्षणचित्रे',
      heading: 'छायाचित्र संग्रह',
      subtitle: 'निवडक छायाचित्रे, हास्य आणि अविस्मरणीय सोहळ्यांचा संग्रह.',
      allFilter: 'सर्व',
      categories: {
        couple: 'वर-वधू',
        groom: 'वर',
        bride: 'वधू',
        family: 'परिवार',
        prewedding: 'प्री-वेडिंग',
        engagement: 'साखरपुडा',
        memories: 'आठवणी',
      },
      emptyHeadline: 'आमचा आठवणींचा अल्बम',
      emptyMessage: 'आमच्या आनंदसोहळ्यातील सुंदर छायाचित्रे आणि परिवाराचे क्षण येथे जपले जातील.',
      frameLabels: ['वर-वधू छायाचित्रे', 'परिवारातील क्षण', 'सोहळ्याच्या आठवणी'],
      openPhoto: 'छायाचित्र पहा',
      closeLightbox: 'छायाचित्र बंद करा',
      previousPhoto: 'मागील छायाचित्र',
      nextPhoto: 'पुढील छायाचित्र',
      photoCounter: '{current} / {total}',
    },
    ceremony: {
      eyebrow: 'मंगल समय',
      heading: 'विवाह तारीख व मुहूर्त',
      subtitle: 'शुभ विवाह सोहळ्याची निश्चित झालेली तारीख.',
      dateTitle: 'विवाह तारीख',
      dayLabel: 'वार',
      muhuratTitle: 'शुभ मुहूर्त',
      timeTitle: 'सोहळ्याची वेळ',
      locationTitle: 'शहर',
      noteLabel: 'टीप',
      awaitingScheduleNote: 'शुभ मुहूर्त आणि सोहळ्याच्या अचूक वेळा स्थळाच्या माहितीसह लवकरच कळवण्यात येतील.',
      addToCalendar: 'तारीख कॅलेंडरमध्ये जतन करा',
    },
    events: {
      eyebrow: 'सोहळ्याची रूपरेषा',
      heading: 'विवाह सोहळे',
      subtitle: 'निश्चित झालेले मुख्य कार्यक्रम आणि समारंभ.',
      confirmedLabel: 'निश्चित',
      addToCalendar: 'कॅलेंडरमध्ये जतन करा',
      shareEvent: 'कार्यक्रम शेअर करा',
      eventShared: 'कार्यक्रमाची माहिती कॉपी झाली आहे.',
      moreCelebrationsNote: 'इतर पारंपारिक कार्यक्रम आणि त्यांच्या वेळा निश्चित होताच येथे दर्शवल्या जातील.',
      timeLabel: 'वेळ',
      venueLabel: 'स्थळ',
    },
    venue: {
      eyebrow: 'विवाह स्थळ',
      heading: 'सोहळ्याचे ठिकाण',
      subtitle: 'लातूर, महाराष्ट्र येथे आपले सहर्ष स्वागत.',
      cityHeading: 'लातूर, महाराष्ट्र, भारत',
      cityOnlyNote: 'शुभ विवाह सोहळा लातूर, महाराष्ट्र येथे संपन्न होणार आहे. मंगल कार्यालयाचे अचूक नाव, पत्ता आणि मार्गदर्शक नकाशा निश्चित झाल्यावर येथे जोडला जाईल.',
      getDirections: 'दिशा पहा',
      openMap: 'गुगल मॅप्समध्ये उघडा',
      addressLabel: 'पत्ता',
      arrivalNoteLabel: 'महत्त्वाची सूचना',
      mapTitle: 'विवाह स्थळाचा नकाशा',
    },
    rsvp: {
      eyebrow: 'कृपया कळवा',
      heading: 'उपस्थिती नोंद',
      subtitle: 'या आनंदसोहळ्यात आपण व आपला परिवार सहभागी व्हाल ही नम्र विनंती.',
      awaitingContactHeading: 'आपली उपस्थिती हीच आमची सन्माननीय भेट',
      awaitingContactMessage:
        '२ फेब्रुवारी २०२७ रोजी लातूर येथे आपले स्वागत करण्यास आम्ही उत्सुक आहोत. उपस्थिती नोंदवण्याचे संपर्क तपशील औपचारिक निमंत्रणासह कळवले जातील.',
      replyByLabel: 'कृपया या तारखेपर्यंत कळवा',
      nameLabel: 'पूर्ण नाव',
      namePlaceholder: 'आपले नाव लिहा',
      guestsLabel: 'एकूण पाहुण्यांची संख्या',
      attendanceLabel: 'आपण सोहळ्याला उपस्थित राहणार आहात का?',
      attendingYes: 'आनंदाने उपस्थित राहणार',
      attendingNo: 'उपस्थित राहणे शक्य नाही',
      contactLabel: 'संपर्क क्रमांक किंवा ईमेल (ऐच्छिक)',
      contactPlaceholder: 'आपला फोन क्रमांक किंवा ईमेल',
      messageLabel: 'शुभेच्छा संदेश (ऐच्छिक)',
      messagePlaceholder: 'वर-वधूसाठी आपल्या शुभेच्छा लिहा',
      submitWhatsApp: 'व्हॉट्सॲपद्वारे उपस्थिती कळवा',
      submitEndpoint: 'उपस्थिती निश्चित करा',
      callHost: 'संपर्क साधा',
      emailHost: 'ईमेल पाठवा',
      contactPersonLabel: 'संपर्क व्यक्ती',
      validationName: 'कृपया संदेश पाठवण्यापूर्वी आपले नाव लिहा.',
      sentSuccess: 'आपल्या प्रतिसादाबद्दल मनःपूर्वक धन्यवाद!',
      sentError: 'सध्या प्रतिसाद पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.',
      decreaseGuests: 'पाहुण्यांची संख्या कमी करा',
      increaseGuests: 'पाहुण्यांची संख्या वाढवा',
      whatsappGreeting: 'नमस्कार! ओंकार आणि नेहा यांच्या शुभ विवाह सोहळ्यासाठी (२ फेब्रुवारी २०२७) माझा प्रतिसाद:',
      whatsappAttending: 'स्थिती: आनंदाने उपस्थित राहणार',
      whatsappDeclining: 'स्थिती: उपस्थित राहणे शक्य नाही',
      whatsappGuestCount: 'पाहुण्यांची संख्या',
      whatsappContact: 'संपर्क',
      whatsappMessage: 'शुभेच्छा',
    },
    music: {
      play: 'संगीत सुरू करा',
      pause: 'संगीत थांबवा',
      mute: 'आवाज बंद करा',
      unmute: 'आवाज सुरू करा',
      playingStatus: 'संगीत सुरू',
      pausedStatus: 'संगीत थांबलेले',
      mutedStatus: 'आवाज बंद',
    },
    closing: {
      eyebrow: 'नव्या प्रवासाची सुरुवात',
      replayWelcome: 'प्रस्तावना पुन्हा पहा',
      backToTop: 'वर जा',
      shareButton: 'निमंत्रण शेअर करा',
      footerNote: 'ओंकार घुगरे आणि नेहा पोखरकर · शुभ विवाह · २०२७',
    },
    calendar: {
      eventTitle: 'ओंकार आणि नेहा — शुभ विवाह सोहळा',
      eventDescription:
        'ओंकार घुगरे आणि नेहा पोखरकर यांचा शुभ विवाह सोहळा — मंगळवार, २ फेब्रुवारी २०२७, लातूर, महाराष्ट्र, भारत.',
      allDayNote: 'सोहळ्याची अचूक वेळ आणि स्थळाची माहिती नंतर कळवण्यात येईल.',
    },
    share: {
      title: 'ओंकार आणि नेहा — शुभ विवाह निमंत्रण',
      bodyTemplate:
        'ओंकार घुगरे आणि नेहा पोखरकर (ओंकार आणि नेहा) यांच्या शुभ विवाह सोहळ्यासाठी आपणास सस्नेह निमंत्रण! मंगळवार, २ फेब्रुवारी २०२७, लातूर, महाराष्ट्र.',
      eventBodyTemplate: '{title} — ओंकार आणि नेहा\n{date}{time}{venue}',
    },
  },
};
