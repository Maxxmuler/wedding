/* =========================================================================
   BILINGUAL SYSTEM — বাংলা (default) | English
   Every visible string on the site comes from this dictionary.
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});
  const STORAGE_KEY = 'mo-wedding-lang';

  const dict = {
    /* ============================== বাংলা ============================== */
    bn: {
      'meta.title': 'ম্যাক্সমুলার ও ঐশি — শুভ বিবাহের নিমন্ত্রণ',
      'meta.description': 'ম্যাক্সমুলার সরকার সুনাম ও ক্লারা রায় ঐশির শুভ বিবাহ — ২৮ ও ২৯ ডিসেম্বর ২০২৬, খুলনা।',
      'a11y.skip': 'মূল বিষয়বস্তুতে যান',
      'common.and': 'এবং',
      'common.close': 'বন্ধ করুন',

      'nav.label': 'প্রধান মেনু',
      'nav.footer': 'ফুটার মেনু',
      'nav.language': 'ভাষা নির্বাচন',
      'nav.menu': 'মেনু খুলুন বা বন্ধ করুন',
      'nav.homeLabel': 'শুরুর অংশে যান',
      'nav.home': 'হোম',
      'nav.invitation': 'নিমন্ত্রণ',
      'nav.couple': 'বর-কনে',
      'nav.events': 'অনুষ্ঠান',
      'nav.location': 'স্থান',

      'opener.blessing': 'ঈশ্বরের আশীর্বাদে একসাথে',
      'opener.names': 'ম্যাক্সমুলার ও ঐশি',
      'opener.date': '২৮ – ২৯ ডিসেম্বর ২০২৬',
      'opener.tagline': '“তারা আর দুজন নয়, কিন্তু একদেহ।”',
      'opener.taglineRef': '— মথি ১৯:৬',
      'opener.open': 'নিমন্ত্রণপত্র খুলুন',

      'names.groom': 'ম্যাক্সমুলার সরকার সুনাম',
      'names.bride': 'ক্লারা রায় ঐশি',

      'hero.eyebrow': 'ঈশ্বরের আশীর্বাদে',
      'hero.sub': 'শুভ বিবাহ',
      'hero.d1date': '২৮ ডিসেম্বর ২০২৬',
      'hero.d1label': 'পবিত্র বিবাহ',
      'hero.d2date': '২৯ ডিসেম্বর ২০২৬',
      'hero.d2label': 'বৌভাত ও প্রীতিভোজ',
      'hero.ctaInvite': 'নিমন্ত্রণপত্র দেখুন',
      'hero.ctaSave': 'ক্যালেন্ডারে রাখুন',
      'hero.scroll': 'নিচে যান',

      'countdown.weddingTitle': 'পবিত্র বিবাহের বাকি',
      'countdown.weddingCardTitle': 'বিবাহের বাকি',
      'countdown.receptionTitle': 'বৌভাতের বাকি',
      'countdown.days': 'দিন',
      'countdown.hours': 'ঘণ্টা',
      'countdown.minutes': 'মিনিট',
      'countdown.seconds': 'সেকেন্ড',
      'countdown.weddingLive': 'পবিত্র বিবাহ অনুষ্ঠান এখন চলছে — ঈশ্বরের প্রশংসা হোক!',
      'countdown.weddingDone': 'ঈশ্বরের কৃপায় ম্যাক্সমুলার ও ঐশি এখন পবিত্র বিবাহবন্ধনে আবদ্ধ।',
      'countdown.receptionLive': 'বৌভাত ও প্রীতিভোজ এখন চলছে — স্বাগতম!',
      'countdown.receptionDone': 'আমাদের আনন্দে অংশ নেওয়ার জন্য আন্তরিক ধন্যবাদ।',

      'verse.heading': 'বাইবেলের বাণী',
      'verse.text': '“ঈশ্বর যা যুক্ত করেছেন, মানুষ যেন তা বিচ্ছিন্ন না করে।”',
      'verse.ref': '— মার্ক ১০:৯',
      'scripture.love': '“এই কারণে পুরুষ তার পিতা-মাতাকে ছেড়ে তার স্ত্রীর সাথে যুক্ত হবে, আর তারা দুজন একদেহ হবে।”',
      'scripture.loveRef': '— আদিপুস্তক ২:২৪',
      'scripture.cord': '“একজনের চেয়ে দুজন ভালো… তিন সুতোয় পাকানো দড়ি সহজে ছেঁড়ে না।”',
      'scripture.cordRef': '— উপদেশক ৪:৯, ১২',
      'scripture.blessing': '“আর সবকিছুর উপরে প্রেমকে ধারণ করো, যা সবকিছুকে নিখুঁত ঐক্যে বেঁধে রাখে।”',
      'scripture.blessingRef': '— কলসীয় ৩:১৪',

      'inv.title': 'নিমন্ত্রণ',
      'inv.subtitle': 'বৌভাত ও প্রীতিভোজ',
      'inv.verse': '“ঈশ্বর যা যুক্ত করেছেন, মানুষ যেন তা বিচ্ছিন্ন না করে।”',
      'inv.verseRef': '(মার্ক ১০:৯)',
      'inv.salute': 'প্রিয় সুধী,',
      'inv.greeting': 'প্রীতি ও শুভেচ্ছা নিবেন।',
      'inv.p1': 'পরম করুণাময় ঈশ্বরের অশেষ কৃপায় আগামী ২৮ ডিসেম্বর ২০২৬ ইং রোজ সোমবার মিস্টার মিলন সরকার ও মিসেস পুষ্প সরকার-এর পুত্র <strong>ম্যাক্সমুলার সরকার সুনাম</strong> এর সাথে মিস্টার মিল্টন রায় ও মিসেস শেলী রায়ের কন্যা <strong>ক্লারা রায় ঐশি</strong> এর পবিত্র বিবাহ সংস্কার অনুষ্ঠিত হবে।',
      'inv.p2': 'এই শুভ বিবাহ উপলক্ষে ২৯ ডিসেম্বর ২০২৬ ইং (১৪ পৌষ ১৪৩৩ বঙ্গাব্দ) রোজ মঙ্গলবার বৌভাত ও প্রীতিভোজের আয়োজন করা হয়েছে।',
      'inv.p3': 'এই আনন্দঘন অনুষ্ঠানে আপনার/আপনাদের সপরিবার উপস্থিতি, প্রার্থনা ও আশীর্বাদ একান্তভাবে কামনা করছি।',
      'inv.signPre': 'নিমন্ত্রণে',
      'inv.signName': 'পরিবারবর্গ',
      'inv.contactLabel': 'প্রয়োজনে যোগাযোগ',
      'inv.contactName': 'মিসেস পুষ্প সরকার (বরের মা)',
      'inv.contactPhone': '০১৯২৩-৫৭৮৮৪৯',

      'couple.eyebrow': 'শুভ পরিণয়',
      'couple.title': 'বর ও কনে',
      'couple.photoAlt': 'ম্যাক্সমুলার সরকার সুনাম ও ক্লারা রায় ঐশির একসাথে তোলা ছবি',
      'couple.caption': 'দুটি হৃদয়, এক বিশ্বাস, এক পথচলা',
      'couple.groomRole': 'বর',
      'couple.brideRole': 'কনে',
      'couple.father': 'পিতা',
      'couple.mother': 'মাতা',
      'couple.address': 'ঠিকানা',
      'couple.groomFather': 'মিস্টার মিলন সরকার',
      'couple.groomMother': 'মিসেস পুষ্প সরকার',
      'couple.groomAddress': 'ঢাংমারী, দাকোপ, খুলনা',
      'couple.brideFather': 'মিস্টার মিল্টন রায়',
      'couple.brideMother': 'মিসেস শেলী রায়',
      'couple.brideAddress': 'মুজগুন্নি প্যারিস পাড়া, খালিশপুর, খুলনা',

      'events.eyebrow': 'শুভ দিনক্ষণ',
      'events.title': 'অনুষ্ঠানসূচি',
      'events.num1': 'অনুষ্ঠান ০১',
      'events.num2': 'অনুষ্ঠান ০২',
      'events.date': 'তারিখ',
      'events.time': 'সময়',
      'events.venue': 'স্থান',
      'events.share': 'শেয়ার করুন',

      'ev.wedding.title': 'পবিত্র বিবাহ খ্রিষ্টযাগ',
      'ev.wedding.alt': 'Holy Matrimony',
      'ev.wedding.dnum': '২৮',
      'ev.wedding.month': 'ডিসেম্বর ২০২৬',
      'ev.wedding.day': 'সোমবার',
      'ev.wedding.date': '২৮ ডিসেম্বর ২০২৬, সোমবার',
      'ev.wedding.time': 'সকাল ১০:০০ টা',
      'ev.wedding.venue': 'সেন্ট মেরিস ক্যাথলিক চার্চ',
      'ev.wedding.address': 'মুজগুন্নি, খালিশপুর, খুলনা, বাংলাদেশ',

      'ev.reception.title': 'বৌভাত ও প্রীতিভোজ',
      'ev.reception.alt': 'Bou Bhat & Reception',
      'ev.reception.dnum': '২৯',
      'ev.reception.month': 'ডিসেম্বর ২০২৬',
      'ev.reception.day': 'মঙ্গলবার',
      'ev.reception.date': '২৯ ডিসেম্বর ২০২৬, মঙ্গলবার',
      'ev.reception.time': 'দুপুর ২:০০ টা',
      'ev.reception.venue': 'বরের বাসভবন',
      'ev.reception.address': 'ঢাংমারী, দাকোপ, খুলনা, বাংলাদেশ',

      'cal.add': 'ক্যালেন্ডারে যোগ করুন',
      'cal.google': 'গুগল ক্যালেন্ডার',
      'cal.download': 'ক্যালেন্ডার ফাইল',
      'cal.panelTitle': 'দুটি অনুষ্ঠানই ক্যালেন্ডারে রাখুন',
      'cal.panelText': 'একটি ফাইলেই দুটি অনুষ্ঠান — অ্যাপল ক্যালেন্ডার, আউটলুক, গুগল ও অন্যান্য ক্যালেন্ডারে কাজ করে।',
      'cal.both': 'দুটি অনুষ্ঠান একসাথে (.ics)',
      'cal.googleWedding': 'গুগলে: বিবাহ',
      'cal.googleReception': 'গুগলে: বৌভাত',
      'cal.howAndroid': 'অ্যান্ড্রয়েডে কীভাবে রাখবেন',
      'cal.android1': '“গুগল ক্যালেন্ডার” বোতামে চাপুন — অনুষ্ঠানের সব তথ্য পূরণ করা অবস্থায় খুলবে।',
      'cal.android2': 'প্রয়োজনে আপনার গুগল অ্যাকাউন্ট বেছে নিন।',
      'cal.android3': 'উপরের “সেভ” (Save) চাপলে তবেই অনুষ্ঠানটি আপনার ক্যালেন্ডারে যুক্ত হবে।',
      'cal.howIphone': 'আইফোনে কীভাবে রাখবেন',
      'cal.iphone1': '“ক্যালেন্ডার ফাইল” বা “দুটি অনুষ্ঠান একসাথে” বোতামে চাপুন।',
      'cal.iphone2': 'Safari জিজ্ঞেস করলে ফাইলটি খুলুন বা ডাউনলোড থেকে খুলুন।',
      'cal.iphone3': '“Add All” বা “Add to Calendar” চাপলে অনুষ্ঠান আপনার ক্যালেন্ডারে যুক্ত হবে।',
      'cal.howDesktop': 'কম্পিউটারে কীভাবে রাখবেন',
      'cal.desktop1': 'গুগল ক্যালেন্ডার ব্যবহার করলে “গুগল ক্যালেন্ডার” বোতাম চাপুন ও “Save” করুন।',
      'cal.desktop2': 'আউটলুক বা অ্যাপল ক্যালেন্ডারের জন্য .ics ফাইলটি ডাউনলোড করুন।',
      'cal.desktop3': 'ডাউনলোড করা ফাইলে ডাবল-ক্লিক করে ক্যালেন্ডার অ্যাপে নিশ্চিত করুন।',
      'cal.note': 'এই ওয়েবসাইট নিজে থেকে কোনো ক্যালেন্ডারে কিছু সেভ করে না — অনুষ্ঠানটি প্রস্তুত করে দেয়, আপনার ক্যালেন্ডার অ্যাপে নিশ্চিত করলে তবেই সেভ হবে।',
      'cal.dialogTitle': 'ক্যালেন্ডারে যোগ করুন',
      'cal.chooseEvent': 'কোন অনুষ্ঠান যোগ করবেন',
      'cal.scopeWedding': 'পবিত্র বিবাহ — ২৮ ডিসেম্বর, সকাল ১০টা',
      'cal.scopeReception': 'বৌভাত ও প্রীতিভোজ — ২৯ ডিসেম্বর, দুপুর ২টা',
      'cal.scopeBoth': 'দুটি অনুষ্ঠানই',
      'cal.googleOpen': 'গুগল ক্যালেন্ডারে খুলুন',
      'cal.icsApple': 'অ্যাপল / আউটলুক / অন্যান্য (.ics ডাউনলোড)',
      'cal.icsReady': 'ক্যালেন্ডার ফাইল প্রস্তুত ও ডাউনলোড হয়েছে। ফাইলটি খুলে আপনার ক্যালেন্ডার অ্যাপে “Add” চেপে নিশ্চিত করুন।',
      'cal.icsFail': 'দুঃখিত, ক্যালেন্ডার ফাইল তৈরি করা যায়নি। অনুগ্রহ করে গুগল ক্যালেন্ডার বোতামটি ব্যবহার করুন।',
      'cal.googleOpened': 'গুগল ক্যালেন্ডার নতুন ট্যাবে খুলেছে — সেখানে “Save” চাপলে অনুষ্ঠানটি যুক্ত হবে।',
      'cal.description': '{event}\n{groom} ও {bride}-এর শুভ বিবাহ।\n\nস্থান: {venue}, {address}\nম্যাপ: {map}\n\nযোগাযোগ: মিসেস পুষ্প সরকার (বরের মা) — ০১৯২৩-৫৭৮৮৪৯\nনিমন্ত্রণপত্র: {url}',
      'cal.titleWedding': 'পবিত্র বিবাহ খ্রিষ্টযাগ — ম্যাক্সমুলার ও ঐশি',
      'cal.titleReception': 'বৌভাত ও প্রীতিভোজ — ম্যাক্সমুলার ও ঐশি',
      'cal.calName': 'ম্যাক্সমুলার ও ঐশির বিবাহ',
      'cal.reminder': 'অনুস্মারক: {event}',

      'map.open': 'গুগল ম্যাপ',
      'map.openFull': 'গুগল ম্যাপে খুলুন',
      'map.directions': 'পথনির্দেশ পান',

      'loc.eyebrow': 'যেভাবে পৌঁছাবেন',
      'loc.title': 'অনুষ্ঠানস্থল',
      'loc.ev1': 'পবিত্র বিবাহ খ্রিষ্টযাগ',
      'loc.ev2': 'বৌভাত ও প্রীতিভোজ',
      'loc.when1': '২৮ ডিসেম্বর ২০২৬ · সকাল ১০:০০ টা',
      'loc.when2': '২৯ ডিসেম্বর ২০২৬ · দুপুর ২:০০ টা',
      'loc.note': 'পথ খুঁজে পেতে সমস্যা হলে যোগাযোগ করুন: মিসেস পুষ্প সরকার — ০১৯২৩-৫৭৮৮৪৯',



      'share.open': 'নিমন্ত্রণ শেয়ার করুন',
      'share.title': 'নিমন্ত্রণ শেয়ার করুন',
      'share.text': 'প্রিয়জনদের সাথে আমাদের আনন্দ ভাগ করে নিন।',
      'share.eventText': 'অনুষ্ঠানের তথ্য শেয়ার করুন: {event}',
      'share.native': 'শেয়ার করুন…',
      'share.copyLink': 'লিংক কপি',
      'share.copyText': 'বার্তা কপি',
      'share.preview': 'শেয়ারের বার্তা',
      'share.copiedLink': 'ওয়েবসাইটের লিংক কপি হয়েছে।',
      'share.copiedText': 'নিমন্ত্রণের বার্তা কপি হয়েছে।',
      'share.copyFail': 'কপি করা যায়নি — নিচের বার্তাটি নির্বাচন করে নিজে কপি করুন।',
      'share.stripTitle': 'আনন্দ ভাগ করে নিন',
      'share.stripText': 'নিমন্ত্রণপত্রটি পরিবার ও বন্ধুদের সাথে শেয়ার করুন অথবা পিডিএফ হিসেবে সংরক্ষণ করুন।',
      'share.message': '✝ শুভ বিবাহের নিমন্ত্রণ ✝\n\nঈশ্বরের অশেষ কৃপায়\nম্যাক্সমুলার সরকার সুনাম ও ক্লারা রায় ঐশি\nপবিত্র বিবাহবন্ধনে আবদ্ধ হতে যাচ্ছেন।\n\n⛪ পবিত্র বিবাহ খ্রিষ্টযাগ\n২৮ ডিসেম্বর ২০২৬, সোমবার, সকাল ১০:০০ টা\nসেন্ট মেরিস ক্যাথলিক চার্চ, মুজগুন্নি, খালিশপুর, খুলনা\n\n🏡 বৌভাত ও প্রীতিভোজ\n২৯ ডিসেম্বর ২০২৬, মঙ্গলবার, দুপুর ২:০০ টা\nবরের বাসভবন, ঢাংমারী, দাকোপ, খুলনা\n\nআপনার সপরিবার উপস্থিতি, প্রার্থনা ও আশীর্বাদ একান্তভাবে কামনা করছি।\n\nনিমন্ত্রণপত্র দেখুন: {url}',
      'share.eventMessage': '✝ {event}\n{groom} ও {bride}\n\n📅 {date}\n🕙 {time}\n📍 {venue}, {address}\n\nম্যাপ: {map}\nনিমন্ত্রণপত্র: {url}',
      'share.shareTitle': 'ম্যাক্সমুলার ও ঐশির শুভ বিবাহ',

      'pdf.button': 'নিমন্ত্রণপত্র ডাউনলোড (PDF)',
      'pdf.title': 'নিমন্ত্রণপত্র ডাউনলোড',
      'pdf.text': 'প্রিন্ট-উপযোগী সুন্দর নিমন্ত্রণপত্র তৈরি হবে, যা আপনি PDF হিসেবে সংরক্ষণ করতে পারবেন।',
      'pdf.langLabel': 'নিমন্ত্রণপত্রের ভাষা',
      'pdf.both': 'দুই ভাষায় (২ পৃষ্ঠা)',
      'pdf.generate': 'PDF তৈরি করুন',
      'pdf.step1': '“PDF তৈরি করুন” চাপলে প্রিন্ট উইন্ডো খুলবে।',
      'pdf.step2': 'প্রিন্টার/Destination হিসেবে “Save as PDF” বেছে নিন (আইফোনে: শেয়ার → Save to Files)।',
      'pdf.step3': '“Save” চাপুন — ফাইলটি আপনার ডিভাইসে সংরক্ষিত হবে।',
      'pdf.familyGroom': 'বরপক্ষ',
      'pdf.familyBride': 'কনেপক্ষ',
      'pdf.son': 'পুত্র: ম্যাক্সমুলার সরকার সুনাম',
      'pdf.daughter': 'কন্যা: ক্লারা রায় ঐশি',

      'footer.blessing': 'ভালোবাসা ও ঈশ্বরের আশীর্বাদে',
      'footer.thanks': '“আমাদের জীবনের এই বিশেষ আনন্দঘন মুহূর্তে পাশে থাকার জন্য আন্তরিক ধন্যবাদ।”'
    },

    /* ============================== ENGLISH ============================== */
    en: {
      'meta.title': 'Maxmuler & Oishi — Wedding Invitation',
      'meta.description': 'The wedding of Maxmuler Sarkar Sunam & Clara Roy Oishi — 28 & 29 December 2026, Khulna, Bangladesh.',
      'a11y.skip': 'Skip to main content',
      'common.and': 'and',
      'common.close': 'Close',

      'nav.label': 'Main menu',
      'nav.footer': 'Footer menu',
      'nav.language': 'Choose language',
      'nav.menu': 'Open or close menu',
      'nav.homeLabel': 'Back to top',
      'nav.home': 'Home',
      'nav.invitation': 'Invitation',
      'nav.couple': 'Couple',
      'nav.events': 'Events',
      'nav.location': 'Location',

      'opener.blessing': "Together with God's Blessings",
      'opener.names': 'Maxmuler & Oishi',
      'opener.date': '28 – 29 December 2026',
      'opener.tagline': '“So they are no longer two, but one flesh.”',
      'opener.taglineRef': '— Matthew 19:6',
      'opener.open': 'Open Invitation',

      'names.groom': 'Maxmuler Sarkar Sunam',
      'names.bride': 'Clara Roy Oishi',

      'hero.eyebrow': "With God's Blessings",
      'hero.sub': 'The Wedding',
      'hero.d1date': '28 December 2026',
      'hero.d1label': 'Wedding Ceremony',
      'hero.d2date': '29 December 2026',
      'hero.d2label': 'Bou Bhat & Reception',
      'hero.ctaInvite': 'View Invitation',
      'hero.ctaSave': 'Save the Date',
      'hero.scroll': 'Scroll down',

      'countdown.weddingTitle': 'Counting down to the Holy Matrimony',
      'countdown.weddingCardTitle': 'Counting down to the Wedding',
      'countdown.receptionTitle': 'Counting down to the Bou Bhat',
      'countdown.days': 'Days',
      'countdown.hours': 'Hours',
      'countdown.minutes': 'Minutes',
      'countdown.seconds': 'Seconds',
      'countdown.weddingLive': 'The Holy Matrimony is taking place now — praise be to God!',
      'countdown.weddingDone': 'By the grace of God, Maxmuler & Oishi are now joined in holy matrimony.',
      'countdown.receptionLive': 'The Bou Bhat & Reception is happening now — welcome!',
      'countdown.receptionDone': 'Thank you for sharing in our joy.',

      'verse.heading': 'Scripture',
      'verse.text': '“What therefore God has joined together, let no one separate.”',
      'verse.ref': '— Mark 10:9',
      'scripture.love': '“Therefore a man will leave his father and his mother, and will join with his wife, and they will be one flesh.”',
      'scripture.loveRef': '— Genesis 2:24',
      'scripture.cord': '“Two are better than one… a threefold cord is not quickly broken.”',
      'scripture.cordRef': '— Ecclesiastes 4:9, 12',
      'scripture.blessing': '“Above all these things, walk in love, which is the bond of perfection.”',
      'scripture.blessingRef': '— Colossians 3:14',

      'inv.title': 'Invitation',
      'inv.subtitle': 'Bou Bhat & Reception',
      'inv.verse': '“What therefore God has joined together, let no one separate.”',
      'inv.verseRef': '(Mark 10:9)',
      'inv.salute': 'Dear Friend,',
      'inv.greeting': 'Please accept our love and warm greetings.',
      'inv.p1': 'By the boundless grace of Almighty God, the Holy Sacrament of Matrimony of <strong>Maxmuler Sarkar Sunam</strong> <em>son of Mr. Milan Sarkar and Mrs. Pushpo Sarkar,</em> with <strong>Clara Roy Oishi</strong> <em>daughter of Mr. Milton Roy and Mrs. Shelly Roy,</em> will be solemnized on Monday, 28 December 2026.',
      'inv.p2': 'On the occasion of this blessed marriage, a Bou Bhat and Reception has been arranged on Tuesday, 29 December 2026 (14 Poush 1433, Bengali calendar).',
      'inv.p3': 'We sincerely request the honour of your presence with your family, together with your prayers and blessings, on this joyous occasion.',
      'inv.signPre': 'With warm regards,',
      'inv.signName': 'The Families',
      'inv.contactLabel': 'For any enquiries',
      'inv.contactName': 'Mrs. Pushpo Sarkar (Mother of the Groom)',
      'inv.contactPhone': '01923-578849',

      'couple.eyebrow': 'The Happy Couple',
      'couple.title': 'Bride & Groom',
      'couple.photoAlt': 'Maxmuler Sarkar Sunam and Clara Roy Oishi photographed together',
      'couple.caption': 'Two hearts, one faith, one journey',
      'couple.groomRole': 'The Groom',
      'couple.brideRole': 'The Bride',
      'couple.father': 'Father',
      'couple.mother': 'Mother',
      'couple.address': 'Address',
      'couple.groomFather': 'Mr. Milan Sarkar',
      'couple.groomMother': 'Mrs. Pushpo Sarkar',
      'couple.groomAddress': 'Dhangmari, Dacope, Khulna',
      'couple.brideFather': 'Mr. Milton Roy',
      'couple.brideMother': 'Mrs. Shelly Roy',
      'couple.brideAddress': 'Mujgunni Paris Para, Khalishpur, Khulna',

      'events.eyebrow': 'Save the Dates',
      'events.title': 'Wedding Events',
      'events.num1': 'Event 01',
      'events.num2': 'Event 02',
      'events.date': 'Date',
      'events.time': 'Time',
      'events.venue': 'Venue',
      'events.share': 'Share Event',

      'ev.wedding.title': 'Holy Matrimony',
      'ev.wedding.alt': 'পবিত্র বিবাহ খ্রিষ্টযাগ',
      'ev.wedding.dnum': '28',
      'ev.wedding.month': 'December 2026',
      'ev.wedding.day': 'Monday',
      'ev.wedding.date': 'Monday, 28 December 2026',
      'ev.wedding.time': '10:00 AM',
      'ev.wedding.venue': "St. Mary's Catholic Church",
      'ev.wedding.address': 'Mujgunni, Khalishpur, Khulna, Bangladesh',

      'ev.reception.title': 'Bou Bhat & Reception',
      'ev.reception.alt': 'বৌভাত ও প্রীতিভোজ',
      'ev.reception.dnum': '29',
      'ev.reception.month': 'December 2026',
      'ev.reception.day': 'Tuesday',
      'ev.reception.date': 'Tuesday, 29 December 2026',
      'ev.reception.time': '2:00 PM',
      'ev.reception.venue': "Groom's Residence",
      'ev.reception.address': 'Dhangmari, Dacope, Khulna, Bangladesh',

      'cal.add': 'Add to Calendar',
      'cal.google': 'Google Calendar',
      'cal.download': 'Download Event',
      'cal.panelTitle': 'Save both events to your calendar',
      'cal.panelText': 'One file with both events — works with Apple Calendar, Outlook, Google and other calendar apps.',
      'cal.both': 'Both Events (.ics)',
      'cal.googleWedding': 'Google: Wedding',
      'cal.googleReception': 'Google: Bou Bhat',
      'cal.howAndroid': 'How to save on Android',
      'cal.android1': 'Tap “Google Calendar” — the event opens with all details filled in.',
      'cal.android2': 'Choose your Google account if asked.',
      'cal.android3': 'The event is added only after you tap “Save” at the top.',
      'cal.howIphone': 'How to save on iPhone',
      'cal.iphone1': 'Tap “Download Event” or “Both Events (.ics)”.',
      'cal.iphone2': 'When Safari asks, open the file (or open it from Downloads).',
      'cal.iphone3': 'Tap “Add All” or “Add to Calendar” to save it.',
      'cal.howDesktop': 'How to save on a computer',
      'cal.desktop1': 'Using Google Calendar? Click “Google Calendar” and then “Save”.',
      'cal.desktop2': 'For Outlook or Apple Calendar, download the .ics file.',
      'cal.desktop3': 'Double-click the downloaded file and confirm in your calendar app.',
      'cal.note': 'This website never saves anything to your calendar by itself — it prepares the event, and it is saved only when you confirm in your calendar app.',
      'cal.dialogTitle': 'Add to Calendar',
      'cal.chooseEvent': 'Which event to add',
      'cal.scopeWedding': 'Holy Matrimony — 28 Dec, 10:00 AM',
      'cal.scopeReception': 'Bou Bhat & Reception — 29 Dec, 2:00 PM',
      'cal.scopeBoth': 'Both events',
      'cal.googleOpen': 'Open in Google Calendar',
      'cal.icsApple': 'Apple / Outlook / Other (download .ics)',
      'cal.icsReady': 'Your calendar file has been prepared and downloaded. Open it and tap “Add” in your calendar app to confirm.',
      'cal.icsFail': 'Sorry, the calendar file could not be created. Please use the Google Calendar button instead.',
      'cal.googleOpened': 'Google Calendar opened in a new tab — tap “Save” there to add the event.',
      'cal.description': '{event}\nThe wedding of {groom} & {bride}.\n\nVenue: {venue}, {address}\nMap: {map}\n\nContact: Mrs. Pushpo Sarkar (Mother of the Groom) — 01923-578849\nInvitation: {url}',
      'cal.titleWedding': 'Holy Matrimony — Maxmuler & Oishi',
      'cal.titleReception': 'Bou Bhat & Reception — Maxmuler & Oishi',
      'cal.calName': 'Maxmuler & Oishi Wedding',
      'cal.reminder': 'Reminder: {event}',

      'map.open': 'Google Maps',
      'map.openFull': 'Open in Google Maps',
      'map.directions': 'Get Directions',

      'loc.eyebrow': 'Finding Your Way',
      'loc.title': 'Venues',
      'loc.ev1': 'Holy Matrimony',
      'loc.ev2': 'Bou Bhat & Reception',
      'loc.when1': '28 December 2026 · 10:00 AM',
      'loc.when2': '29 December 2026 · 2:00 PM',
      'loc.note': 'Need help finding the way? Call Mrs. Pushpo Sarkar — 01923-578849',



      'share.open': 'Share Invitation',
      'share.title': 'Share the Invitation',
      'share.text': 'Share our joy with your loved ones.',
      'share.eventText': 'Share event details: {event}',
      'share.native': 'Share…',
      'share.copyLink': 'Copy Link',
      'share.copyText': 'Copy Text',
      'share.preview': 'Share message',
      'share.copiedLink': 'Website link copied.',
      'share.copiedText': 'Invitation text copied.',
      'share.copyFail': 'Could not copy — please select the message below and copy it manually.',
      'share.stripTitle': 'Share the Joy',
      'share.stripText': 'Share this invitation with family and friends, or keep a copy as a PDF.',
      'share.message': "✝ Wedding Invitation ✝\n\nBy the grace of God\nMaxmuler Sarkar Sunam & Clara Roy Oishi\nare getting married.\n\n⛪ Holy Matrimony\nMonday, 28 December 2026, 10:00 AM\nSt. Mary's Catholic Church, Mujgunni, Khalishpur, Khulna\n\n🏡 Bou Bhat & Reception\nTuesday, 29 December 2026, 2:00 PM\nGroom's Residence, Dhangmari, Dacope, Khulna\n\nWe warmly request your presence with your family, along with your prayers and blessings.\n\nView the invitation: {url}",
      'share.eventMessage': '✝ {event}\n{groom} & {bride}\n\n📅 {date}\n🕙 {time}\n📍 {venue}, {address}\n\nMap: {map}\nInvitation: {url}',
      'share.shareTitle': 'Wedding of Maxmuler & Oishi',

      'pdf.button': 'Download Invitation (PDF)',
      'pdf.title': 'Download Invitation',
      'pdf.text': 'A beautifully formatted, print-ready invitation will be prepared for you to save as a PDF.',
      'pdf.langLabel': 'Invitation language',
      'pdf.both': 'Both languages (2 pages)',
      'pdf.generate': 'Create PDF',
      'pdf.step1': 'Press “Create PDF” — the print window opens.',
      'pdf.step2': 'Choose “Save as PDF” as the printer/destination (iPhone: Share → Save to Files).',
      'pdf.step3': 'Press “Save” — the file is stored on your device.',
      'pdf.familyGroom': "Groom's Family",
      'pdf.familyBride': "Bride's Family",
      'pdf.son': 'Son: Maxmuler Sarkar Sunam',
      'pdf.daughter': 'Daughter: Clara Roy Oishi',

      'footer.blessing': "With Love & God's Blessings",
      'footer.thanks': '“Thank you for being part of our special celebration.”'
    }
  };

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  let current = 'bn';

  function digits(value, lang) {
    const s = String(value);
    return (lang || current) === 'bn' ? s.replace(/[0-9]/g, (d) => BN_DIGITS[d]) : s;
  }

  function tl(lang, key, vars) {
    let s = dict[lang] && key in dict[lang] ? dict[lang][key] : null;
    if (s === null) {
      if (window.console) console.warn('[i18n] missing key', lang, key);
      s = dict.en[key] != null ? dict.en[key] : key;
    }
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    }
    return s;
  }

  function t(key, vars) { return tl(current, key, vars); }

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function store(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
  }

  function apply(lang, opts) {
    if (!dict[lang]) lang = 'bn';
    current = lang;
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.lang = lang;
    document.title = t('meta.title');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml); // trusted, static dictionary content only
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((x) => x.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });

    if (!opts || opts.persist !== false) store(lang);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function init() {
    const cfg = (W.config && W.config.defaultLanguage) || 'bn';
    const saved = readStored();
    apply(saved === 'bn' || saved === 'en' ? saved : cfg, { persist: false });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-lang]');
      if (!btn) return;
      if (btn.dataset.setLang !== current) apply(btn.dataset.setLang);
    });
  }

  W.i18n = { t, tl, digits, apply, init, lang: () => current, dict };
})();
