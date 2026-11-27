import { LanguageCode } from "@/types";

export interface I18nDictionary {
  siteTitle: string;
  siteSubtitle: string;
  emergencyHelpline: string;
  helplineCallNow: string;
  tabMessage: string;
  tabEmail: string;
  tabLink: string;
  tabQr: string;
  tabScreenshot: string;
  tabApk: string;
  analyzeButton: string;
  analyzingText: string;
  trySampleLabel: string;
  clearButton: string;
  verdictTitle: string;
  riskLow: string;
  riskMedium: string;
  riskHigh: string;
  riskCritical: string;
  scoreLabel: string;
  reasonCodesTitle: string;
  recommendedStepsTitle: string;
  userStatePrompt: string;
  stateNotActed: string;
  stateClicked: string;
  statePaid: string;
  howItWorksTitle: string;
  whatToDoIfActedTitle: string;
  knownLimitsTitle: string;
  disclaimerText: string;
  downloadComplaint: string;
  shareWarning: string;
  navCheck: string;
  navStats: string;
  navAbout: string;

  // Editorial Section 1: How a check works
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;

  // Editorial Section 2: What to do if you already acted
  tableUserStatus: string;
  tableUrgency: string;
  tableActions: string;
  status1Label: string;
  status1Urgency: string;
  status1Action: string;
  status2Label: string;
  status2Urgency: string;
  status2Action: string;
  status3Label: string;
  status3Urgency: string;
  status3Action: string;

  // Editorial Section 3: Known limits
  knownLimitP1: string;
  knownLimitP2: string;

  // Action Checklist & Recovery instructions
  situationTitle: string;
  situationSubtitle: string;
  goldenHourTitle: string;
  goldenHourDesc: string;
  callHelplineNow: string;
  filePortalComplaint: string;
  recommendedStepsHeader: string;
  instructionsCount: string;
  priorityAction: string;
  openResource: string;
  generateComplaintBtn: string;
  warnFamilyBtn: string;

  // Tab instructions
  messageLabel: string;
  messagePlaceholder: string;
  emailSubjectLabel: string;
  emailFromLabel: string;
  emailReplyToLabel: string;
  emailBodyLabel: string;
  emailOrUpload: string;
  linkLabel: string;
  linkPlaceholder: string;
  qrInstructions: string;
  screenshotInstructions: string;
  apkInstructions: string;
}

export const translations: Record<LanguageCode, I18nDictionary> = {
  en: {
    siteTitle: "SafeNet",
    siteSubtitle: "Public incident-response and scam verification for Indian citizens.",
    emergencyHelpline: "National Cyber Crime Helpline: 1930",
    helplineCallNow: "Call 1930",
    tabMessage: "Message / SMS",
    tabEmail: "Email",
    tabLink: "Link / URL",
    tabQr: "QR Code",
    tabScreenshot: "Screenshot OCR",
    tabApk: "Android APK",
    analyzeButton: "Check for threats",
    analyzingText: "Evaluating indicators...",
    trySampleLabel: "Try a sample:",
    clearButton: "Clear",
    verdictTitle: "Threat assessment",
    riskLow: "Low risk: No known scam patterns detected",
    riskMedium: "Medium risk: Suspicious elements present",
    riskHigh: "High risk: Strong threat indicators detected",
    riskCritical: "Critical risk: High probability scam or fraud attack",
    scoreLabel: "Threat score",
    reasonCodesTitle: "Why this was flagged",
    recommendedStepsTitle: "Immediate safety checklist",
    userStatePrompt: "What is your situation right now?",
    stateNotActed: "1. I have not acted",
    stateClicked: "2. I clicked or entered details",
    statePaid: "3. I transferred money",
    howItWorksTitle: "How a check works",
    whatToDoIfActedTitle: "What to do if you already acted",
    knownLimitsTitle: "Known limits of this tool",
    disclaimerText: "SafeNet is a free public-interest tool. A low-risk result does not guarantee that a message is genuine. Always confirm unexpected requests through official banking channels.",
    downloadComplaint: "Download complaint summary",
    shareWarning: "Warn family on WhatsApp",
    navCheck: "Analyze",
    navStats: "Live statistics",
    navAbout: "About SafeNet",

    step1Title: "Pattern & Keyword Analysis",
    step1Desc: "The input is matched against verified Indian scam templates: fake electricity disconnection alerts, fraudulent KYC warnings, fake UPI collect cashback schemes, digital arrest impersonation, courier redelivery fees, and fake job tasks.",
    step2Title: "Domain & Header Forensics",
    step2Desc: "Extracted links are checked for punycode homographs, deceptive subdomains, URL shorteners, and suspicious TLDs. For emails, SafeNet detects display-name spoofing, sender and reply-to mismatches, freemail bank impersonation, and HTML hyperlink discrepancies.",
    step3Title: "Privacy-Preserving Action Mapping",
    step3Desc: "SafeNet never stores the raw message text or addresses. The action engine maps identified threat indicators to step-by-step guidance based on whether you have not acted, clicked a link, or transferred funds.",

    tableUserStatus: "User Status",
    tableUrgency: "Urgency",
    tableActions: "Immediate Corrective Actions",
    status1Label: "I have not acted",
    status1Urgency: "Preventative",
    status1Action: "Do not click links. Do not call the telephone number sent in the message. Report the sender number on Sanchar Saathi (Chakshu) to help disconnect scam lines.",
    status2Label: "I clicked or entered details",
    status2Urgency: "High (Urgent)",
    status2Action: "Immediately change netbanking passwords, reset UPI PIN, and call your bank to freeze netbanking access. If credentials were entered on a fake site, monitor SMS alerts for unauthorized OTP requests.",
    status3Label: "I transferred money",
    status3Urgency: "Critical (Golden Hour)",
    status3Action: "Dial 1930 immediately. Contact your bank customer service to initiate transaction recall. File a formal complaint on cybercrime.gov.in with transaction reference numbers (UTR/RRN).",

    knownLimitP1: "SafeNet is an automated, rules-based threat scanner designed to catch recognized patterns of Indian cyber fraud. It is not an official government agency and cannot recover stolen money directly.",
    knownLimitP2: "A 'Low Risk' verdict indicates that no known scam signatures or malicious indicators were identified. Scammers continuously adapt their language and register new domains. When in doubt, always independently verify alerts by calling your bank or utility provider using official contact numbers from their verified website or card.",

    situationTitle: "What is your situation right now?",
    situationSubtitle: "Select your status to get exact, tailored recovery and reporting instructions:",
    goldenHourTitle: "Immediate Financial Escalation Required (Golden Hour)",
    goldenHourDesc: "The first 2 to 3 hours after a fraudulent transfer are critical. Calling the National Cyber Crime Helpline immediately enables authorities to freeze transaction corridors before scammers withdraw the funds.",
    callHelplineNow: "Call 1930 Helpline Now",
    filePortalComplaint: "File Complaint on cybercrime.gov.in",
    recommendedStepsHeader: "Recommended Next Steps",
    instructionsCount: "instructions",
    priorityAction: "Priority Action",
    openResource: "Open resource",
    generateComplaintBtn: "Generate Cyber Crime Complaint Text",
    warnFamilyBtn: "Warn Family & Friends on WhatsApp",

    messageLabel: "Paste SMS, WhatsApp message, or suspicious text:",
    messagePlaceholder: "e.g. Your electricity power will be disconnected tonight at 9:30 pm. Call electricity officer immediately at 9876543210...",
    emailSubjectLabel: "Subject line:",
    emailFromLabel: "Sender (From):",
    emailReplyToLabel: "Reply-To address (optional):",
    emailBodyLabel: "Email body text:",
    emailOrUpload: "Or upload raw .eml file for deep header inspection",
    linkLabel: "Paste website link or URL to inspect:",
    linkPlaceholder: "e.g. https://sbi-kyc-update.top/login.php",
    qrInstructions: "Point your camera at a QR code, or upload an image containing a QR payload.",
    screenshotInstructions: "Upload a screenshot of a suspicious message, WhatsApp chat, or webpage for OCR text extraction.",
    apkInstructions: "Upload an Android APK file for safe in-memory inspection of dangerous permissions and predatory lending terms."
  },

  hi: {
    siteTitle: "सेफनेट (SafeNet)",
    siteSubtitle: "भारतीय नागरिकों के लिए जनहित साइबर सुरक्षा और धोखाधड़ी जांच मंच।",
    emergencyHelpline: "राष्ट्रीय साइबर अपराध हेल्पलाइन: 1930",
    helplineCallNow: "1930 पर कॉल करें",
    tabMessage: "संदेश / एसएमएस",
    tabEmail: "ईमेल",
    tabLink: "वेबसाइट लिंक",
    tabQr: "क्यूआर कोड",
    tabScreenshot: "स्क्रीनशॉट ओसीआर",
    tabApk: "एंड्रॉइड एपीके",
    analyzeButton: "जांच करें",
    analyzingText: "संकेतों की जांच हो रही है...",
    trySampleLabel: "उदाहरण देखें:",
    clearButton: "हटाएं",
    verdictTitle: "सुरक्षा परिणाम",
    riskLow: "कम जोखिम: कोई ज्ञात धोखाधड़ी संकेत नहीं मिला",
    riskMedium: "मध्यम जोखिम: संदिग्ध तत्व उपस्थित हैं",
    riskHigh: "उच्च जोखिम: मजबूत धोखाधड़ी संकेत मिले",
    riskCritical: "गंभीर जोखिम: अत्यधिक संभावित साइबर हमला या ठगी",
    scoreLabel: "जोखिम अंक",
    reasonCodesTitle: "यह चेतावनी क्यों दिखाई गई",
    recommendedStepsTitle: "तुरंत करने योग्य सुरक्षा कदम",
    userStatePrompt: "इस समय आपकी स्थिति क्या है?",
    stateNotActed: "1. मैंने कुछ नहीं किया है",
    stateClicked: "2. मैंने लिंक खोला या जानकारी भरी",
    statePaid: "3. मैंने पैसे भेज दिए हैं",
    howItWorksTitle: "जांच कैसे काम करती है",
    whatToDoIfActedTitle: "यदि आप पहले ही कार्रवाई कर चुके हैं तो क्या करें",
    knownLimitsTitle: "इस टूल की सीमाएं",
    disclaimerText: "सेफनेट एक निःशुल्क जनहित सेवा है। कम जोखिम का मतलब यह नहीं है कि संदेश पूरी तरह सुरक्षित है। हमेशा अपने बैंक से सीधे पुष्टि करें।",
    downloadComplaint: "शिकायत का विवरण डाउनलोड करें",
    shareWarning: "व्हाट्सएप पर परिवार को सतर्क करें",
    navCheck: "जांचें",
    navStats: "आंकड़े",
    navAbout: "सेफनेट के बारे में",

    step1Title: "पैटर्न एवं कीवर्ड विश्लेषण",
    step1Desc: "संदेश की जांच सत्यापित भारतीय धोखाधड़ी प्रारूपों से की जाती है: बिजली काटने की फर्जी चेतावनी, केवाईसी अपडेट धोखा, यूपीआई कलेक्ट फ्रॉड, डिजिटल अरेस्ट का डर, कूरियर शुल्क और फर्जी नौकरी के टास्क।",
    step2Title: "डोमेन एवं हेडर फोरेंसिक",
    step2Desc: "निकाले गए लिंक में फर्जी डोमेन, छिपे हुए सबडोमेन, यूआरएल शॉर्टनर और संदिग्ध टीएलडी की जांच की जाती है। ईमेल में प्रेषक नाम की जालसाजी, रिप्लाई-टू विसंगति और फर्जी बैंक दावों को पकड़ा जाता है।",
    step3Title: "गोपनीयता सुरक्षित निर्देश",
    step3Desc: "सेफनेट आपके मूल संदेश या व्यक्तिगत पते कभी संग्रहित नहीं करता। आपके द्वारा उठाए गए कदमों के आधार पर यह प्रणाली आपको चरणबद्ध बचाव निर्देश प्रदान करती है।",

    tableUserStatus: "उपयोगकर्ता स्थिति",
    tableUrgency: "तात्कालिकता",
    tableActions: "तुरंत सुधारात्मक कदम",
    status1Label: "मैंने कुछ नहीं किया है",
    status1Urgency: "निवारक",
    status1Action: "किसी लिंक पर क्लिक न करें। संदेश में दिए गए नंबर पर कॉल न करें। संचार साथी (चक्षु पोर्टल) पर संदिग्ध नंबर की शिकायत दर्ज करें ताकि नंबर बंद कराया जा सके।",
    status2Label: "मैंने लिंक खोला या जानकारी भरी",
    status2Urgency: "उच्च (अति आवश्यक)",
    status2Action: "तुरंत नेटबैंकिंग पासवर्ड बदलें, यूपीआई पिन रीसेट करें और अपने बैंक को कॉल करके इंटरनेट बैंकिंग फ्रीज कराएं। अनधिकृत ओटीपी के लिए एसएमएस सूचनाओं पर नजर रखें।",
    status3Label: "मैंने पैसे भेज दिए हैं",
    status3Urgency: "गंभीर (गोल्डन ऑवर)",
    status3Action: "बिना देर किए 1930 डायल करें। अपने बैंक ग्राहक सेवा से तुरंत लेनदेन रोकने का अनुरोध करें। यूटीआर/आरआरएन संदर्भ संख्या के साथ cybercrime.gov.in पर औपचारिक शिकायत दर्ज करें।",

    knownLimitP1: "सेफनेट भारतीय साइबर धोखाधड़ी के ज्ञात पैटर्न पकड़ने के लिए बना एक स्वचालित टूल है। यह कोई सरकारी एजेंसी नहीं है और सीधे पैसे वापस नहीं दिला सकता।",
    knownLimitP2: "कम जोखिम का मतलब यह है कि ज्ञात धोखाधड़ी संकेत नहीं मिले। ठग लगातार अपने तरीके बदलते हैं। संदेह होने पर हमेशा अपने बैंक या सेवा प्रदाता की आधिकारिक वेबसाइट से मिले नंबर पर ही संपर्क करें।",

    situationTitle: "इस समय आपकी स्थिति क्या है?",
    situationSubtitle: "सटीक और प्रासंगिक सुरक्षा निर्देश प्राप्त करने के लिए अपनी वर्तमान स्थिति चुनें:",
    goldenHourTitle: "तुरंत वित्तीय कार्रवाई आवश्यक (गोल्डन ऑवर)",
    goldenHourDesc: "धोखाधड़ी लेनदेन के शुरुआती 2 से 3 घंटे अत्यंत महत्वपूर्ण होते हैं। तुरंत 1930 राष्ट्रीय हेल्पलाइन पर कॉल करने से अधिकारी जालसाजों द्वारा पैसे निकाले जाने से पहले बैंक चैनल फ्रीज कर सकते हैं।",
    callHelplineNow: "1930 हेल्पलाइन पर अभी कॉल करें",
    filePortalComplaint: "cybercrime.gov.in पर शिकायत दर्ज करें",
    recommendedStepsHeader: "अनुशंसित अगले कदम",
    instructionsCount: "निर्देश",
    priorityAction: "प्राथमिक कार्रवाई",
    openResource: "संसाधन खोलें",
    generateComplaintBtn: "साइबर अपराध शिकायत पत्र तैयार करें",
    warnFamilyBtn: "व्हाट्सएप पर परिवार और मित्रों को सतर्क करें",

    messageLabel: "एसएमएस, व्हाट्सएप संदेश या संदिग्ध पाठ यहां चिपकाएं:",
    messagePlaceholder: "उदा. आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत बिजली अधिकारी से 9876543210 पर संपर्क करें...",
    emailSubjectLabel: "विषय (Subject):",
    emailFromLabel: "प्रेषक (From):",
    emailReplyToLabel: "उत्तर पता (Reply-To, यदि उपलब्ध हो):",
    emailBodyLabel: "ईमेल पाठ्य सामग्री:",
    emailOrUpload: "या विस्तृत जांच के लिए .eml फाइल अपलोड करें",
    linkLabel: "जांचने के लिए वेबसाइट लिंक यहां चिपकाएं:",
    linkPlaceholder: "उदा. https://sbi-kyc-update.top/login.php",
    qrInstructions: "कैमरे को क्यूआर कोड के सामने लाएं या क्यूआर कोड वाली छवि अपलोड करें।",
    screenshotInstructions: "संदिग्ध संदेश, व्हाट्सएप चैट या वेबपेज का स्क्रीनशॉट अपलोड करें।",
    apkInstructions: "संदिग्ध अनुमतियों और अवैध ऋण नियमों की सुरक्षित जांच के लिए एंड्रॉइड एपीके फाइल अपलोड करें।"
  },

  bn: {
    siteTitle: "সেফনেট (SafeNet)",
    siteSubtitle: "ভারতীয় নাগরিকদের জন্য সার্বজনীন প্রতারণা প্রতিরোধ ও সুরক্ষা সহায়ক।",
    emergencyHelpline: "জাতীয় সাইবার ক্রাইম হেল্পলাইন: 1930",
    helplineCallNow: "1930 নম্বরে কল করুন",
    tabMessage: "মেসেজ / এসএমএস",
    tabEmail: "ইমেল",
    tabLink: "ওয়েবসাইট লিঙ্ক",
    tabQr: "কিউআর কোড",
    tabScreenshot: "স্ক্রিনশট ওসিআর",
    tabApk: "অ্যান্ড্রয়েড এপিকে",
    analyzeButton: "যাচাই করুন",
    analyzingText: "বিশ্লেষণ করা হচ্ছে...",
    trySampleLabel: "নমুনা পরীক্ষা করুন:",
    clearButton: "মুছুন",
    verdictTitle: "নিরাপত্তা ফলাফল",
    riskLow: "কম ঝুঁকি: কোনো পরিচিত প্রতারণার নমুনা মেলেনি",
    riskMedium: "মাঝারি ঝুঁকি: সন্দেহজনক উপাদানের উপস্থিতি রয়েছে",
    riskHigh: "উচ্চ ঝুঁকি: স্পষ্ট প্রতারণামূলক সংকেত পাওয়া গেছে",
    riskCritical: "মারাত্মক ঝুঁকি: নিশ্চিত সাইবার প্রতারণা বা জালিয়াতির আক্রমণ",
    scoreLabel: "ঝুঁকির মাত্রা",
    reasonCodesTitle: "চিহ্নিত করার কারণসমূহ",
    recommendedStepsTitle: "জরুরি পদক্ষেপসমূহ",
    userStatePrompt: "বর্তমানে আপনার পরিস্থিতি কী?",
    stateNotActed: "1. আমি কিছু করিনি",
    stateClicked: "2. আমি লিঙ্কে ক্লিক করেছি বা তথ্য দিয়েছি",
    statePaid: "3. আমি টাকা পাঠিয়ে দিয়েছি",
    howItWorksTitle: "যাচাই কীভাবে কাজ করে",
    whatToDoIfActedTitle: "আপনি পদক্ষেপ নিয়ে থাকলে করণীয়",
    knownLimitsTitle: "এই প্ল্যাটফর্মের সীমাবদ্ধতা",
    disclaimerText: "সেফনেট একটি সম্পূর্ণ বিনামূল্যের জনস্বার্থমূলক সেবা। কম ঝুঁকি মানেই শতভাগ নিরাপত্তা নয়। প্রয়োজনে আপনার ব্যাংকে সরাসরি যোগাযোগ করুন।",
    downloadComplaint: "অভিযোগের সারসংক্ষেপ ডাউনলোড করুন",
    shareWarning: "হোয়াটসঅ্যাপে পরিবারকে সতর্ক করুন",
    navCheck: "যাচাই করুন",
    navStats: "পরিসংখ্যান",
    navAbout: "সেফনেট সম্পর্কে",

    step1Title: "প্যাটার্ন ও কিওয়ার্ড বিশ্লেষণ",
    step1Desc: "ইনপুটটি যাচাইকৃত ভারতীয় প্রতারণার কাঠামোর সাথে মেলানো হয়: ভুয়া বিদ্যুৎ সংযোগ বিচ্ছিন্ন করার বার্তা, কেওয়াইসি সতর্কতা, ভুয়া ইউপিআই ক্যাশব্যাক, ডিজিটাল অ্যারেস্ট ভীতি এবং ভুয়া কাজের প্রস্তাব।",
    step2Title: "ডোমেন ও হেডার ফরেনসিক",
    step2Desc: "প্রাপ্ত লিঙ্কগুলিতে ভুয়া ডোমেন, লুকানো সাবডোমেন এবং সন্দেহজনক টিএলডি পরীক্ষা করা হয়। ইমেলে প্রেরকের নাম নকল, অসঙ্গতিপূর্ণ রিপ্লাই ঠিকানা এবং ভুয়া ব্যাংকিং দাবি চিহ্নিত করা হয়।",
    step3Title: "গোপনীয়তা অক্ষুণ্ণ রেখে সমাধান",
    step3Desc: "সেফনেট কখনোই আপনার মূল বার্তা বা ব্যক্তিগত তথ্য সংরক্ষণ করে না। আপনি ইতোমধ্যে কোনো পদক্ষেপ নিয়েছেন কিনা তার ওপর ভিত্তি করে ধাপে ধাপে নির্দেশনা প্রদান করা হয়।",

    tableUserStatus: "ব্যবহারকারীর অবস্থা",
    tableUrgency: "জরুরিতা",
    tableActions: "তাৎক্ষণিক সংশোধনমূলক পদক্ষেপ",
    status1Label: "আমি কিছু করিনি",
    status1Urgency: "প্রতিরোধমূলক",
    status1Action: "কোনো লিঙ্কে ক্লিক করবেন না। মেসেজে উল্লেখিত নম্বরে ফোন করবেন না। প্রতারকদের সিম বন্ধ করার জন্য সঞ্চার সাথী (চক্ষু পোর্টাল)-এ অভিযোগ করুন।",
    status2Label: "আমি লিঙ্কে ক্লিক করেছি বা তথ্য দিয়েছি",
    status2Urgency: "উচ্চ (জরুরি)",
    status2Action: "অবিলম্বে নেটব্যাঙ্কিং পাসওয়ার্ড পরিবর্তন করুন, ইউপিআই পিন রিসেট করুন এবং ব্যাংক অ্যাকাউন্টের অনলাইন লেনদেন সাময়িকভাবে বন্ধ রাখতে ব্যাংকে জানান।",
    status3Label: "আমি টাকা পাঠিয়ে দিয়েছি",
    status3Urgency: "মারাত্মক (গোল্ডেন আওয়ার)",
    status3Action: "এক মুহূর্ত দেরি না করে 1930 নম্বরে ডায়াল করুন। ব্যাংকের সাথে যোগাযোগ করে লেনদেন প্রত্যাহারের আবেদন জানান। ট্রানজ্যাকশন রেফারেন্স নম্বর সহ cybercrime.gov.in-এ অভিযোগ করুন।",

    knownLimitP1: "সেফনেট ভারতীয় সাইবার প্রতারণার পরিচিত ধরন চিহ্নিত করার একটি স্বয়ংক্রিয় মাধ্যম। এটি সরকারি সংস্থা নয় এবং সরাসরি টাকা উদ্ধার করতে পারে না।",
    knownLimitP2: "কম ঝুঁকির অর্থ কোনো পরিচিত বিপদ মেলেনি। প্রতারকরা প্রতিনিয়ত নতুন কৌশল তৈরি করে। সন্দেহের ক্ষেত্রে সর্বদা ব্যাংকের আনুষ্ঠানিক ওয়েবসাইটের নম্বরে কথা বলুন।",

    situationTitle: "বর্তমানে আপনার পরিস্থিতি কী?",
    situationSubtitle: "সঠিক ও কার্যকর সুরক্ষা নির্দেশ পেতে আপনার বর্তমান অবস্থা নির্বাচন করুন:",
    goldenHourTitle: "অবিলম্বে আর্থিক পদক্ষেপ প্রয়োজন (গোল্ডেন আওয়ার)",
    goldenHourDesc: "প্রতারণামূলক লেনদেনের প্রথম ২ থেকে ৩ ঘণ্টা সবচেয়ে গুরুত্বপূর্ণ। অবিলম্বে 1930 জাতীয় হেল্পলাইনে কল করলে অপরাধীরা টাকা তোলার আগেই ব্যাংক চ্যানেল অবরুদ্ধ করা সম্ভব হয়।",
    callHelplineNow: "এখনই 1930 হেল্পলাইনে কল করুন",
    filePortalComplaint: "cybercrime.gov.in-এ অভিযোগ জানান",
    recommendedStepsHeader: "প্রস্তাবিত পরবর্তী পদক্ষেপসমূহ",
    instructionsCount: "টি নির্দেশনা",
    priorityAction: "অগ্রাধিকার পদক্ষেপ",
    openResource: "পোর্টাল খুলুন",
    generateComplaintBtn: "সাইবার ক্রাইম অভিযোগ পত্র প্রস্তুত করুন",
    warnFamilyBtn: "হোয়াটসঅ্যাপে পরিবার ও বন্ধুদের সতর্ক করুন",

    messageLabel: "এসএমএস, হোয়াটসঅ্যাপ মেসেজ বা সন্দেহজনক লেখা পেস্ট করুন:",
    messagePlaceholder: "যেমন: আজ রাত ৯:৩০ টায় বিদ্যুৎ সংযোগ বিচ্ছিন্ন করা হবে। অবিলম্বে ৯৮৭৬৫৪৩২১০ নম্বরে যোগাযোগ করুন...",
    emailSubjectLabel: "বিষয় (Subject):",
    emailFromLabel: "প্রেরক (From):",
    emailReplyToLabel: "উত্তর ঠিকানা (Reply-To):",
    emailBodyLabel: "ইমেলের মূল বক্তব্য:",
    emailOrUpload: "অথবা গভীর বিশ্লেষণের জন্য .eml ফাইল আপলোড করুন",
    linkLabel: "ওয়েবসাইট লিঙ্ক এখানে পেস্ট করুন:",
    linkPlaceholder: "যেমন: https://sbi-kyc-update.top/login.php",
    qrInstructions: "ক্যামেরা কিউআর কোডের দিকে ধরুন অথবা কিউআর কোড যুক্ত ছবি আপলোড করুন।",
    screenshotInstructions: "সন্দেহজনক মেসেজ বা চ্যাটের স্ক্রিনশট আপলোড করুন।",
    apkInstructions: "বিপজ্জনক অনুমতি ও বেআইনি ঋণের শর্ত নিরাপদে পরীক্ষার জন্য অ্যান্ড্রয়েড এপিকে ফাইল আপলোড করুন।"
  },

  mr: {
    siteTitle: "सेफनेट (SafeNet)",
    siteSubtitle: "भारतीय नागरिकांसाठी सायबर फसवणूक तपासणी आणि मदत प्रणाली.",
    emergencyHelpline: "राष्ट्रीय सायबर गुन्हे हेल्पलाइन: 1930",
    helplineCallNow: "1930 वर कॉल करा",
    tabMessage: "संदेश / एसएमएस",
    tabEmail: "ईमेल",
    tabLink: "वेबसाइट लिंक",
    tabQr: "क्यूआर कोड",
    tabScreenshot: "स्क्रीनशॉट ओसीआर",
    tabApk: "अँड्रॉइड एपीके",
    analyzeButton: "तपासा",
    analyzingText: "तपासणी सुरू आहे...",
    trySampleLabel: "नमुना तपासा:",
    clearButton: "साफ करा",
    verdictTitle: "सुरक्षा निष्कर्ष",
    riskLow: "कमी धोका: कोणताही ज्ञात फसवणूक प्रकार आढळला नाही",
    riskMedium: "मध्यम धोका: संशयास्पद घटक उपस्थित आहेत",
    riskHigh: "उच्च धोका: गंभीर फसवणुकीचे संकेत आढळले",
    riskCritical: "गंभीर धोका: सायबर फसवणूक किंवा हल्ल्याची दाट शक्यता",
    scoreLabel: "धोका गुण",
    reasonCodesTitle: "धोका आढळण्याचे कारण",
    recommendedStepsTitle: "तातडीने करावयाच्या उपाययोजना",
    userStatePrompt: "सध्या आपली स्थिती काय आहे?",
    stateNotActed: "1. मी कोणतीही कृती केलेली नाही",
    stateClicked: "2. मी लिंक उघडली किंवा माहिती भरली",
    statePaid: "3. मी पैसे पाठवले आहेत",
    howItWorksTitle: "तपासणी कशी कार्य करते",
    whatToDoIfActedTitle: "तुम्ही आधीच कृती केली असल्यास काय करावे",
    knownLimitsTitle: "या प्रणालीच्या मर्यादा",
    disclaimerText: "सेफनेट हे लोकहितासाठी मोफत साधन आहे. कमी धोका याचा अर्थ संदेश संपूर्णपणे सुरक्षित आहे असा होत नाही. नेहमी आपल्या बँकेशी थेट संपर्क साधा.",
    downloadComplaint: "तक्रार सारांश डाउनलोड करा",
    shareWarning: "व्हॉट्सॲपवर कुटुंबियांना सावध करा",
    navCheck: "तपासा",
    navStats: "आकडेवारी",
    navAbout: "सेफनेट बद्दल",

    step1Title: "पद्धती आणि कीवर्ड विश्लेषण",
    step1Desc: "संदेश भारतातील प्रचलित फसवणुकीच्या नमुन्यांशी तपासला जातो: वीज खंडित होण्याची खोटी भीती, केवायसी अपडेट फसवणूक, युपीआय कलेक्ट फ्रॉड, डिजिटल अटक आणि बनावट नोकरीचे आमिष.",
    step2Title: "डोमेन आणि हेडर फॉरेन्सिक्स",
    step2Desc: "काढून घेतलेल्या लिंक्समध्ये बनावट डोमेन्स, गुप्त सबडोमेन्स आणि संशयास्पद टीएलडी तपासले जातात. ईमेलमध्ये पाठवणाऱ्याचे नाव फसवणे आणि खोट्या बँक दाव्यांची तपासणी होते.",
    step3Title: "गोपनीयता जपणारी मार्गदर्शन पद्धती",
    step3Desc: "सेफनेट मूळ संदेश किंवा पत्ते कधीही जतन करत नाही. तुम्ही कोणती कृती केली आहे यावर आधारित अचूक पायऱ्या दिल्या जातात.",

    tableUserStatus: "वापरकर्ता स्थिती",
    tableUrgency: "तातडी",
    tableActions: "तातडीची सुधारात्मक कृती",
    status1Label: "मी कोणतीही कृती केलेली नाही",
    status1Urgency: "प्रतिबंधात्मक",
    status1Action: "कोणत्याही लिंकवर क्लिक करू नका. संदेशात दिलेल्या क्रमांकावर फोन करू नका. संशयास्पद नंबर संचार साथी (चक्षु पोर्टल) वर नोंदवा.",
    status2Label: "मी लिंक उघडली किंवा माहिती भरली",
    status2Urgency: "उच्च (तातडीचे)",
    status2Action: "ताबडतोब नेटबँकिंग पासवर्ड बदला, युपीआय पिन रिसेट करा आणि नेटबँकिंग तात्पुरते बंद करण्यासाठी बँकेला कळवा.",
    status3Label: "मी पैसे पाठवले आहेत",
    status3Urgency: "गंभीर (गोल्डन अवर)",
    status3Action: "त्वरित 1930 डायल करा. व्यवहार थांबवण्यासाठी बँकेशी संपर्क साधा. युटीआर क्रमांकासह cybercrime.gov.in वर तक्रार नोंदवा.",

    knownLimitP1: "सेफनेट भारतीय सायबर गुन्ह्यांचे ज्ञात प्रकार शोधण्यासाठी तयार केलेले स्वयंचलित साधन आहे. ही कोणतीही सरकारी संस्था नाही.",
    knownLimitP2: "कमी धोका म्हणजे कोणतीही ज्ञात फसवणूक आढळली नाही. शंका असल्यास नेहमी बँकेच्या अधिकृत संकेतस्थळावरील क्रमांकावर संपर्क साधा.",

    situationTitle: "सध्या आपली स्थिती काय आहे?",
    situationSubtitle: "अचूक आणि योग्य मार्गदर्शन मिळवण्यासाठी आपली सद्यस्थिती निवडा:",
    goldenHourTitle: "तातडीने आर्थिक पावले उचलणे आवश्यक (गोल्डन अवर)",
    goldenHourDesc: "फसवणूक झाल्यानंतर पहिले २ ते ३ तास अत्यंत महत्त्वाचे असतात. 1930 वर तात्काळ कॉल केल्याने पैसे काढण्यापूर्वी ते थांबवणे शक्य होते.",
    callHelplineNow: "आत्ताच 1930 हेल्पलाइनवर कॉल करा",
    filePortalComplaint: "cybercrime.gov.in वर तक्रार नोंदवा",
    recommendedStepsHeader: "पुढील सुचवलेली पावले",
    instructionsCount: "सूचना",
    priorityAction: "प्राधान्य कृती",
    openResource: "माहिती स्रोत उघडा",
    generateComplaintBtn: "सायबर तक्रार मसुदा तयार करा",
    warnFamilyBtn: "कुटुंब आणि मित्रांना व्हॉट्सॲपवर सावध करा",

    messageLabel: "एसएमएस, व्हॉट्सॲप संदेश किंवा संशयास्पद मजकूर येथे पेस्ट करा:",
    messagePlaceholder: "उदा. आज रात्री ९:३० वाजता वीज खंडित केली जाईल. तात्काळ ९८७६५४३२१० वर संपर्क करा...",
    emailSubjectLabel: "विषय (Subject):",
    emailFromLabel: "पाठवणारा (From):",
    emailReplyToLabel: "उत्तर पत्ता (Reply-To):",
    emailBodyLabel: "ईमेल मजकूर:",
    emailOrUpload: "किंवा तपासणीसाठी .eml फाइल अपलोड करा",
    linkLabel: "वेबसाइट लिंक येथे पेस्ट करा:",
    linkPlaceholder: "उदा. https://sbi-kyc-update.top/login.php",
    qrInstructions: "कॅमेरा क्यूआर कोडसमोर धरा किंवा क्यूआर कोड प्रतिमा अपलोड करा.",
    screenshotInstructions: "संदेश किंवा चॅटचा स्क्रीनशॉट अपलोड करा.",
    apkInstructions: "अवैध परवानग्या तपासण्यासाठी अँड्रॉइड एपीके फाइल अपलोड करा."
  },

  kn: {
    siteTitle: "ಸೇಫ್‌ನೆಟ್ (SafeNet)",
    siteSubtitle: "ಭಾರತೀಯ ನಾಗರಿಕರಿಗಾಗಿ ಸಾರ್ವಜನಿಕ ಸೈಬರ್ ವಂಚನೆ ತಡೆ ಮತ್ತು ರಕ್ಷಣೆ ವೇದಿಕೆ.",
    emergencyHelpline: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ: 1930",
    helplineCallNow: "1930 ಗೆ ಕರೆ ಮಾಡಿ",
    tabMessage: "ಸಂದೇಶ / ಎಸ್ಎಂಎಸ್",
    tabEmail: "ಇಮೇಲ್",
    tabLink: "ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್",
    tabQr: "ಕ್ಯೂಆರ್ ಕೋಡ್",
    tabScreenshot: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಒಸಿಆರ್",
    tabApk: "ಆಂಡ್ರಾಯ್ಡ್ ಎಪಿಕೆ",
    analyzeButton: "ಪರಿಶೀಲಿಸಿ",
    analyzingText: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    trySampleLabel: "ಮಾದರಿಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ:",
    clearButton: "ತೆರವುಗೊಳಿಸಿ",
    verdictTitle: "ಸುರಕ್ಷತಾ ಮೌಲ್ಯಮಾಪನ",
    riskLow: "ಕಡಿಮೆ ಅಪಾಯ: ಯಾವುದೇ ವಂಚನೆ ಮಾದರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    riskMedium: "ಮಧ್ಯಮ ಅಪಾಯ: ಅನುಮಾನಾಸ್ಪದ ಅಂಶಗಳು ಕಂಡುಬಂದಿವೆ",
    riskHigh: "ಹೆಚ್ಚಿನ ಅಪಾಯ: ಗಂಭೀರ ವಂಚನೆಯ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ",
    riskCritical: "ತೀವ್ರ ಅಪಾಯ: ಸೈಬರ್ ವಂಚನೆ ಅಥವಾ ದಾಳಿಯ ತೀವ್ರ ಸಾಧ್ಯತೆ",
    scoreLabel: "ಅಪಾಯ ಅಂಕಗಳು",
    reasonCodesTitle: "ಕಾರಣಗಳು",
    recommendedStepsTitle: "ತಕ್ಷಣದ ಸುರಕ್ಷತಾ ಹಂತಗಳು",
    userStatePrompt: "ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ ಏನು?",
    stateNotActed: "1. ನಾನು ಯಾವುದೇ ಕ್ರಮ ಕೈಗೊಂಡಿಲ್ಲ",
    stateClicked: "2. ನಾನು ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ ಅಥವಾ ವಿವರ ನಮೂದಿಸಿದ್ದೇನೆ",
    statePaid: "3. ನಾನು ಹಣ ವರ್ಗಾವಣೆ ಮಾಡಿದ್ದೇನೆ",
    howItWorksTitle: "ಪರಿಶೀಲನೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    whatToDoIfActedTitle: "ನೀವು ಈಗಾಗಲೇ ಕ್ರಮ ಕೈಗೊಂಡಿದ್ದರೆ ಏನು ಮಾಡಬೇಕು",
    knownLimitsTitle: "ಈ ಉಪಕರಣದ ಮಿತಿಗಳು",
    disclaimerText: "ಸೇಫ್‌ನೆಟ್ ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿಯ ಉಚಿತ ಸಾಧನವಾಗಿದೆ. ಕಡಿಮೆ ಅಪಾಯವೆಂದರೆ ಸಂದೇಶ ಸಂಪೂರ್ಣವಾಗಿ ಅಧಿಕೃತವೆಂದು ಅರ್ಥವಲ್ಲ. ಯಾವಾಗಲೂ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮೂಲಕ ನೇರವಾಗಿ ದೃಢೀಕರಿಸಿ.",
    downloadComplaint: "ದೂರು ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    shareWarning: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕುಟುಂಬವನ್ನು ಎಚ್ಚರಿಸಿ",
    navCheck: "ಪರಿಶೀಲಿಸಿ",
    navStats: "ಅಂಕಿಅಂಶಗಳು",
    navAbout: "ಸೇಫ್‌ನೆಟ್ ಬಗ್ಗೆ",

    step1Title: "ಮಾದರಿ ಮತ್ತು ಕೀವರ್ಡ್ ವಿಶ್ಲೇಷಣೆ",
    step1Desc: "ಸಂದೇಶವನ್ನು ಭಾರತೀಯ ವಂಚನೆ ವಿಧಾನಗಳೊಂದಿಗೆ ಹೋಲಿಸಲಾಗುತ್ತದೆ: ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತ ಎಚ್ಚರಿಕೆ, ನಕಲಿ ಕೆವೈಸಿ, ಯುಪಿಐ ಕಲೆಕ್ಟ್ ವಂಚನೆ, ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆ ಮತ್ತು ನಕಲಿ ಉದ್ಯೋಗ ಕೊಡುಗೆಗಳು.",
    step2Title: "ಡೊಮೇನ್ ಮತ್ತು ಹೆಡರ್ ವಿಧಿವಿಜ್ಞಾನ",
    step2Desc: "ಲಿಂಕ್‌ಗಳಲ್ಲಿ ನಕಲಿ ಡೊಮೇನ್‌ಗಳು, ಮರೆಮಾಚಿದ ಸಬ್‌ಡೊಮೇನ್‌ಗಳು ಮತ್ತು ಸಂಶಯಾಸ್ಪದ ಟಿಎಲ್‌ಡಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ. ಇಮೇಲ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದವರ ಹೆಸರು ನಕಲು ಮತ್ತು ಸುಳ್ಳು ಬ್ಯಾಂಕ್ ಕ್ಲೈಮ್‌ಗಳನ್ನು ಪತ್ತೆ ಮಾಡಲಾಗುತ್ತದೆ.",
    step3Title: "ಗೌಪ್ಯತೆ ರಕ್ಷಿಸುವ ಮಾರ್ಗದರ್ಶನ",
    step3Desc: "ಸೇಫ್‌ನೆಟ್ ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ನೀವು ಕೈಗೊಂಡ ಕ್ರಮಗಳ ಆಧಾರದ ಮೇಲೆ ಹಂತ-ಹಂತದ ರಕ್ಷಣಾ ಮಾರ್ಗದರ್ಶನ ನೀಡಲಾಗುತ್ತದೆ.",

    tableUserStatus: "ಬಳಕೆದಾರರ ಸ್ಥಿತಿ",
    tableUrgency: "ತುರ್ತು",
    tableActions: "ತಕ್ಷಣದ ಕ್ರಮಗಳು",
    status1Label: "ನಾನು ಯಾವುದೇ ಕ್ರಮ ಕೈಗೊಂಡಿಲ್ಲ",
    status1Urgency: "ತಡೆಗಟ್ಟುವ ಕ್ರಮ",
    status1Action: "ಯಾವುದೇ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ. ಸಂದೇಶದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ. ವಂಚಕರ ಸಂಖ್ಯೆ ರದ್ದುಗೊಳಿಸಲು ಸಂಚಾರ್ ಸಾಥಿ (ಚಕ್ಷು ಪೋರ್ಟಲ್) ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.",
    status2Label: "ನಾನು ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ ಅಥವಾ ವಿವರ ನಮೂದಿಸಿದ್ದೇನೆ",
    status2Urgency: "ಹೆಚ್ಚಿನ ತುರ್ತು",
    status2Action: "ತಕ್ಷಣವೇ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ, ಯುಪಿಐ ಪಿನ್ ಮರುಹೊಂದಿಸಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಸ್ಥಗಿತಗೊಳಿಸಲು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.",
    status3Label: "ನಾನು ಹಣ ವರ್ಗಾವಣೆ ಮಾಡಿದ್ದೇನೆ",
    status3Urgency: "ತೀವ್ರ ತುರ್ತು (ಗೋಲ್ಡನ್ ಅವರ್)",
    status3Action: "ತಡಮಾಡದೆ 1930 ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ. ವಹಿವಾಟು ಹಿಂಪಡೆಯಲು ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ. ಯುಟಿಆರ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.",

    knownLimitP1: "ಸೇಫ್‌ನೆಟ್ ಸೈಬರ್ ವಂಚನೆ ಗುರುತಿಸಲು ರೂಪಿಸಲಾದ ಸ್ವಯಂಚಾಲಿತ ಸಾಧನವಾಗಿದೆ. ಇದು ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯಲ್ಲ.",
    knownLimitP2: "ಕಡಿಮೆ ಅಪಾಯವೆಂದರೆ ಯಾವುದೇ ಅಪಾಯ ಪತ್ತೆಯಾಗಿಲ್ಲ ಎಂದರ್ಥ. ಅನುಮಾನವಿದ್ದಲ್ಲಿ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.",

    situationTitle: "ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ ಏನು?",
    situationSubtitle: "ನಿಖರವಾದ ರಕ್ಷಣಾ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಲು ನಿಮ್ಮ ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
    goldenHourTitle: "ತಕ್ಷಣದ ಹಣಕಾಸು ಕ್ರಮ ಅಗತ್ಯ (ಗೋಲ್ಡನ್ ಅವರ್)",
    goldenHourDesc: "ಹಣ ವರ್ಗಾವಣೆಯಾದ ಮೊದಲ ೨ ರಿಂದ ೩ ಗಂಟೆಗಳು ಅತ್ಯಂತ ನಿರ್ಣಾಯಕ. 1930 ಗೆ ಕರೆ ಮಾಡುವುದರಿಂದ ವಂಚಕರು ಹಣ ಹಿಂಪಡೆಯುವ ಮುನ್ನ ಅದನ್ನು ತಡೆಯಬಹುದು.",
    callHelplineNow: "ಈಗಲೇ 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ",
    filePortalComplaint: "cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ",
    recommendedStepsHeader: "ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಹಂತಗಳು",
    instructionsCount: "ಸೂಚನೆಗಳು",
    priorityAction: "ಆದ್ಯತೆಯ ಕ್ರಮ",
    openResource: "ಸಂಪನ್ಮೂಲ ತೆರೆಯಿರಿ",
    generateComplaintBtn: "ದೂರು ಕರಡು ರಚಿಸಿ",
    warnFamilyBtn: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕುಟುಂಬವನ್ನು ಎಚ್ಚರಿಸಿ",

    messageLabel: "ಸಂದೇಶ ಅಥವಾ ಪಠ್ಯವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ:",
    messagePlaceholder: "ಉದಾ: ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ತಕ್ಷಣ 9876543210 ಗೆ ಕರೆ ಮಾಡಿ...",
    emailSubjectLabel: "ವಿಷಯ (Subject):",
    emailFromLabel: "ಕಳುಹಿಸಿದವರು (From):",
    emailReplyToLabel: "ಪ್ರತ್ಯುತ್ತರ ವಿಳಾಸ (Reply-To):",
    emailBodyLabel: "ಇಮೇಲ್ ಪಠ್ಯ:",
    emailOrUpload: "ಅಥವಾ ವಿವರವಾದ ತಪಾಸಣೆಗಾಗಿ .eml ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    linkLabel: "ಪರಿಶೀಲಿಸಲು ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ನಮೂದಿಸಿ:",
    linkPlaceholder: "ಉದಾ: https://sbi-kyc-update.top/login.php",
    qrInstructions: "ಕ್ಯಾಮೆರಾವನ್ನು ಕ್ಯೂಆರ್ ಕೋಡ್ ಕಡೆಗೆ ತೋರಿಸಿ ಅಥವಾ ಕ್ಯೂಆರ್ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    screenshotInstructions: "ಸಂದೇಹಾಸ್ಪದ ಸಂದೇಶದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    apkInstructions: "ಅನುಮಾನಾಸ್ಪದ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಆಂಡ್ರಾಯ್ಡ್ ಎಪಿಕೆ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ."
  }
};

export const ACTION_TRANSLATIONS: Record<LanguageCode, Record<string, { title: string; description: string }>> = {
  en: {
    REPORT_1930: {
      title: "Call Cyber Crime Helpline 1930 immediately",
      description: "Dial 1930 without delay. The first 2 to 3 hours (the golden hour) are crucial for banks to freeze fraudulent transfers."
    },
    CALL_BANK: {
      title: "Contact your bank using official card or website number",
      description: "Call your bank customer care to freeze compromised accounts, cards, or UPI IDs. Use only the number printed on your card or official app."
    },
    REPORT_PORTAL: {
      title: "File an official complaint on cybercrime.gov.in",
      description: "Submit details of the fraud, transaction IDs, phone numbers, and screenshots on the National Cyber Crime Reporting Portal."
    },
    REPORT_SANCHAR_SAATHI: {
      title: "Report suspect communication on Sanchar Saathi (Chakshu)",
      description: "Report the sender number and message on the Department of Telecommunications Chakshu facility to help disconnect scam lines."
    },
    SAVE_EVIDENCE: {
      title: "Preserve all screenshots and transaction references",
      description: "Do not delete SMS, chat history, or payment receipts. Capture screenshots showing date, time, and sender details."
    },
    CHANGE_PASSWORD: {
      title: "Change banking, email, and UPI passwords immediately",
      description: "Update passwords from a clean device. Ensure new passwords are strong and not reused across services."
    },
    ENABLE_2FA: {
      title: "Enable two factor authentication on primary accounts",
      description: "Turn on two factor verification for email, banking, and social accounts."
    },
    DECLINE_COLLECT_REQUEST: {
      title: "Decline the UPI collect request in your app",
      description: "Open your UPI app and tap Decline. Never approve unexpected payment or collect requests."
    },
    NO_PIN_TO_RECEIVE: {
      title: "Remember: Entering UPI PIN sends money, never receives",
      description: "Receiving funds never requires entering a UPI PIN, password, or scanning a QR code."
    },
    NEVER_SHARE_OTP_PIN: {
      title: "Never share OTP, PIN, or CVV with anyone",
      description: "Legitimate bank officials and government representatives will never ask for your one time password or card CVV."
    },
    DO_NOT_CLICK: {
      title: "Do not tap or open links in this message",
      description: "Links in unsolicited messages can direct to phishing clones or download malicious payloads."
    },
    DO_NOT_REPLY: {
      title: "Do not reply or engage with the sender",
      description: "Replying confirms your phone number is active and invites further targeted manipulation."
    },
    DELETE_AND_BLOCK: {
      title: "Block the sender and report message as spam",
      description: "Block the sender number in your messaging app and mark the thread as spam."
    },
    DO_NOT_PAY_OR_CALL: {
      title: "Do not pay any money or call the given number",
      description: "Never send money to unverified callers or follow instructions sent via unsolicited SMS."
    },
    UNINSTALL_UNKNOWN_APPS: {
      title: "Uninstall suspicious apps and revoke permissions",
      description: "Check device settings for recently downloaded APKs or unknown device administrators and remove them immediately."
    },
    FREEZE_NETBANKING: {
      title: "Request your bank to temporarily lock internet banking",
      description: "Call your bank customer care to freeze online transactions until credentials are reset."
    }
  },
  hi: {
    REPORT_1930: {
      title: "तुरंत राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें",
      description: "बिना किसी देरी के 1930 डायल करें। धोखाधड़ी से स्थानांतरित पैसे को फ्रीज कराने के लिए शुरुआती 2 से 3 घंटे (गोल्डन ऑवर) अत्यंत महत्वपूर्ण होते हैं।"
    },
    CALL_BANK: {
      title: "अपने बैंक से आधिकारिक कार्ड या वेबसाइट नंबर पर संपर्क करें",
      description: "खाता, कार्ड या यूपीआई आईडी ब्लॉक कराने के लिए बैंक कस्टमर केयर को कॉल करें। केवल अपने डेबिट कार्ड या आधिकारिक ऐप पर लिखे नंबर का ही उपयोग करें।"
    },
    REPORT_PORTAL: {
      title: "cybercrime.gov.in पर औपचारिक शिकायत दर्ज करें",
      description: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल पर लेन-देन संख्या, फोन नंबर और स्क्रीनशॉट के साथ पूरा विवरण जमा करें।"
    },
    REPORT_SANCHAR_SAATHI: {
      title: "संचार साथी (चक्षु) पर संदिग्ध संदेश की रिपोर्ट करें",
      description: "दूरसंचार विभाग की चक्षु सुविधा पर नंबर की शिकायत करें ताकि धोखेबाजों के सिम कार्ड तुरंत ब्लॉक किए जा सकें।"
    },
    SAVE_EVIDENCE: {
      title: "सभी स्क्रीनशॉट और लेन-देन संदर्भ सुरक्षित रखें",
      description: "एसएमएस, चैट हिस्ट्री या भुगतान रसीद न हटाएं। तारीख, समय और प्रेषक विवरण दिखाने वाले स्क्रीनशॉट संभाल कर रखें।"
    },
    CHANGE_PASSWORD: {
      title: "बैंकिंग, ईमेल और यूपीआई पासवर्ड तुरंत बदलें",
      description: "किसी सुरक्षित डिवाइस से तुरंत पासवर्ड बदलें। सुनिश्चित करें कि नए पासवर्ड मजबूत हों और अन्यत्र उपयोग न किए गए हों।"
    },
    ENABLE_2FA: {
      title: "मुख्य खातों पर टू-फैक्टर प्रमाणीकरण (2FA) चालू करें",
      description: "ईमेल, बैंकिंग और सोशल मीडिया खातों की अतिरिक्त सुरक्षा के लिए दो-चरणीय सत्यापन सक्रिय करें।"
    },
    DECLINE_COLLECT_REQUEST: {
      title: "यूपीआई ऐप में कलेक्ट रिक्वेस्ट को अस्वीकार (Decline) करें",
      description: "अपना यूपीआई ऐप खोलें और Decline पर टैप करें। कभी भी अप्रत्याशित कलेक्ट अनुरोध को स्वीकार न करें।"
    },
    NO_PIN_TO_RECEIVE: {
      title: "याद रखें: यूपीआई पिन डालने से पैसे कटते हैं, मिलते नहीं",
      description: "पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन डालने, पासवर्ड भरने या क्यूआर कोड स्कैन करने की आवश्यकता नहीं होती।"
    },
    NEVER_SHARE_OTP_PIN: {
      title: "ओटीपी, पिन या सीवीवी किसी के साथ साझा न करें",
      description: "असली बैंक अधिकारी या सरकारी कर्मचारी कभी भी आपका गुप्त ओटीपी, यूपीआई पिन या कार्ड सीवीवी नहीं मांगते।"
    },
    DO_NOT_CLICK: {
      title: "इस संदेश में दिए गए किसी भी लिंक को न खोलें",
      description: "अपरिचित संदेशों के लिंक फर्जी वेबसाइटों पर ले जाते हैं या फोन में हानिकारक फाइल डाउनलोड करवा सकते हैं।"
    },
    DO_NOT_REPLY: {
      title: "प्रेषक को कोई उत्तर न दें और बातचीत न करें",
      description: "उत्तर देने से धोखेबाजों को पुष्टि हो जाती है कि आपका नंबर सक्रिय है और वे अधिक दबाव बनाने लगते हैं।"
    },
    DELETE_AND_BLOCK: {
      title: "नंबर को ब्लॉक करें और स्पैम के रूप में चिह्नित करें",
      description: "अपने मैसेजिंग ऐप में प्रेषक के नंबर को ब्लॉक करें और संदेश को स्पैम रिपोर्ट करें।"
    },
    DO_NOT_PAY_OR_CALL: {
      title: "कोई भुगतान न करें और दिए गए नंबर पर कॉल न करें",
      description: "अज्ञात कॉल करने वालों के झांसे में आकर कभी पैसे न भेजें और न ही उनके नंबर पर बात करें।"
    },
    UNINSTALL_UNKNOWN_APPS: {
      title: "संदिग्ध ऐप्स अनइंस्टॉल करें और अनुमतियां हटाएं",
      description: "फोन सेटिंग्स में जाकर हाल ही में डाउनलोड की गई अज्ञात एपीके या संदिग्ध ऐप को तुरंत हटा दें।"
    },
    FREEZE_NETBANKING: {
      title: "बैंक से नेटबैंकिंग सुविधा तुरंत रोकने का अनुरोध करें",
      description: "पासवर्ड रीसेट होने तक अनधिकृत निकासी रोकने के लिए बैंक से इंटरनेट बैंकिंग सेवाएं अस्थायी रूप से फ्रीज कराएं।"
    }
  },
  bn: {
    REPORT_1930: {
      title: "অবিলম্বে সাইবার ক্রাইম হেল্পলাইন 1930 নম্বরে কল করুন",
      description: "বিন্দুমাত্র দেরি না করে 1930 ডায়াল করুন। প্রতারিত অর্থ আটকে দিতে প্রথম ২ থেকে ৩ ঘণ্টা (গোল্ডেন আওয়ার) সবচেয়ে কার্যকর।"
    },
    CALL_BANK: {
      title: "অফিসিয়াল কার্ড বা ওয়েবসাইটের নম্বরে আপনার ব্যাংকে জানান",
      description: "অ্যাকাউন্ট, কার্ড বা ইউপিআই আইডি সুরক্ষিত করতে ব্যাংক কাস্টমার কেয়ারে কল করুন। কখনোই মেসেজে আসা নম্বরে ফোন করবেন না।"
    },
    REPORT_PORTAL: {
      title: "cybercrime.gov.in পোর্টালে আনুষ্ঠানিক অভিযোগ দায়ের করুন",
      description: "জাতীয় সাইবার ক্রাইম পোর্টালে প্রতারণার তথ্য, ট্রানজ্যাকশন আইডি ও স্ক্রিনশট সহ অভিযোগ নথিভুক্ত করুন।"
    },
    REPORT_SANCHAR_SAATHI: {
      title: "সঞ্চার সাথী (চক্ষু) পোর্টালে ভুয়া মেসেজের রিপোর্ট করুন",
      description: "টেলিকম বিভাগের চক্ষু পরিষেবায় সন্দেহজনক নম্বর রিপোর্ট করে জালিয়াতদের সিম ব্লক করতে সহায়তা করুন।"
    },
    SAVE_EVIDENCE: {
      title: "সকল স্ক্রিনশট এবং লেনদেনের প্রমাণ নিরাপদে সংরক্ষণ করুন",
      description: "এসএমএস, চ্যাট বা পেমেন্ট রসিদ মুছে ফেলবেন না। তারিখ, সময় ও প্রেরকের নম্বর সহ প্রমাণ রাখুন।"
    },
    CHANGE_PASSWORD: {
      title: "ব্যাংকিং, ইমেল এবং ইউপিআই পাসওয়ার্ড অবিলম্বে পরিবর্তন করুন",
      description: "একটি নিরাপদ ফোন বা কম্পিউটার থেকে নতুন শক্তিশালী পাসওয়ার্ড তৈরি করুন যা পূর্বে ব্যবহার করেননি।"
    },
    ENABLE_2FA: {
      title: "গুরুত্বপূর্ণ অ্যাকাউন্টগুলিতে টু-ফ্যাক্টর অথেনটিকেশন চালু করুন",
      description: "ইমেল ও আর্থিক অ্যাকাউন্টগুলির অতিরিক্ত সুরক্ষায় দ্বি-স্তরীয় যাচাইকরণ সক্রিয় করুন।"
    },
    DECLINE_COLLECT_REQUEST: {
      title: "ইউপিআই অ্যাপে মানি কलेक्ट রিকোয়েস্ট রিজেক্ট (Decline) করুন",
      description: "আপনার ইউপিআই অ্যাপ খুলে রিকোয়েস্ট ডিক্লাইন করুন। অপ্রত্যাশিত কোনো পেমেন্ট অনুমোদন করবেন না।"
    },
    NO_PIN_TO_RECEIVE: {
      title: "মনে রাখবেন: ইউপিআই পিন দিলে টাকা চলে যায়, কখনো টাকা পাওয়া যায় না",
      description: "টাকা গ্রহণ করার জন্য কখনোই ইউপিআই পিন, পাসওয়ার্ড বা কিউআর কোড স্ক্যান করার প্রয়োজন হয় না।"
    },
    NEVER_SHARE_OTP_PIN: {
      title: "ওটিপি, পিন বা সিভিভি কারো সাথে শেয়ার করবেন না",
      description: "কোনো ব্যাংক কর্মকর্তা বা পুলিশ কখনোই আপনার গোপন ওটিপি বা কার্ডের সিভিভি জানতে চাইবে না।"
    },
    DO_NOT_CLICK: {
      title: "এই মেসেজের কোনো লিঙ্কে ক্লিক করবেন না",
      description: "অপরিচিত মেসেজের লিঙ্ক আপনাকে নকল সাইটে নিয়ে গিয়ে তথ্য চুরি করতে পারে।"
    },
    DO_NOT_REPLY: {
      title: "প্রেরককে কোনো উত্তর দেবেন না",
      description: "উত্তর দিলে তারা নিশ্চিত হয় যে আপনার ফোনটি সক্রিয় এবং আরও মানসিক চাপ সৃষ্টি করতে পারে।"
    },
    DELETE_AND_BLOCK: {
      title: "নম্বরটি ব্লক করুন এবং স্প্যাম হিসেবে রিপোর্ট করুন",
      description: "আপনার ফোনে প্রেরকের নম্বর ব্লক করুন যাতে পুনরায় কোনো মেসেজ না আসে।"
    },
    DO_NOT_PAY_OR_CALL: {
      title: "কোনো টাকা দেবেন না এবং মেসেজের নম্বরে কল করবেন না",
      description: "ভয় দেখিয়ে টাকা আদায়ের ফাঁদে পা দেবেন না এবং দেওয়া নম্বরে কখনোই কথা বলবেন না।"
    },
    UNINSTALL_UNKNOWN_APPS: {
      title: "সন্দেহজনক অ্যাপ অবিলম্বে আনইনস্টল করুন",
      description: "ফোনের সেটিংসে গিয়ে অপরিচিত কোনো এপিকে বা রিমোট অ্যাক্সেস অ্যাপ থাকলে সাথে সাথে মুছে ফেলুন।"
    },
    FREEZE_NETBANKING: {
      title: "ব্যাংককে নেটব্যাঙ্কিং সাময়িকভাবে বন্ধ রাখতে অনুরোধ করুন",
      description: "অননুমোদিত লেনদেন রুখতে পাসওয়ার্ড নতুন করে সেট না হওয়া পর্যন্ত ইন্টারনেট ব্যাংকিং বন্ধ রাখুন।"
    }
  },
  mr: {
    REPORT_1930: {
      title: "त्वरित सायबर क्राईम हेल्पलाइन 1930 वर कॉल करा",
      description: "कोणताही विलंब न करता 1930 डायल करा. बँक ट्रान्सफर थांबवण्यासाठी पहिले २ ते ३ तास अत्यंत महत्त्वाचे असतात."
    },
    CALL_BANK: {
      title: "अधिकृत कार्ड किंवा वेबसाइट क्रमांकावर बँकेशी संपर्क साधा",
      description: "खाते किंवा कार्ड ब्लॉक करण्यासाठी बँक कस्टमर केअरशी बोला. मेसेजमधील नंबर कधीही वापरू नका."
    },
    REPORT_PORTAL: {
      title: "cybercrime.gov.in वर तक्रार नोंदवा",
      description: "व्यवहार क्रमांक आणि पुराव्यांसह राष्ट्रीय सायबर पोर्टलवर अधिकृत तक्रार दाखल करा."
    },
    REPORT_SANCHAR_SAATHI: {
      title: "संचार साथी (चक्षू) वर संशयास्पद नंबरची नोंद करा",
      description: "दूरसंचार विभागाच्या चक्षू पोर्टलवर नंबर नोंदवून फसव्या सिम कार्ड्सवर बंदी आणा."
    },
    SAVE_EVIDENCE: {
      title: "सर्व स्क्रीनशॉट्स आणि व्यवहारांचे पुरावे जतन करा",
      description: "एसएमएस, चॅट किंवा पावत्या नष्ट करू नका. तारीख आणि वेळेचे स्क्रीनशॉट तपासासाठी महत्त्वाचे ठरतात."
    },
    CHANGE_PASSWORD: {
      title: "बँकिंग, ईमेल आणि युपीआय पासवर्ड त्वरित बदला",
      description: "सुरक्षित डिव्हाइसवरून नवीन आणि मजबूत पासवर्ड तयार करा."
    },
    ENABLE_2FA: {
      title: "खात्यांवर टू-फॅक्टर पडताळणी सुरू करा",
      description: "अतिरिक्त सुरक्षेसाठी सर्व महत्त्वाच्या खात्यांवर द्वि-स्तरीय पडताळणी सक्रिय करा."
    },
    DECLINE_COLLECT_REQUEST: {
      title: "युपीआय अ‍ॅपमधील कलेक्ट विनंती नाकारा (Decline)",
      description: "युपीआय अ‍ॅप उघडून Decline करा. संशयास्पद व्यवहारांना मंजुरी देऊ नका."
    },
    NO_PIN_TO_RECEIVE: {
      title: "लक्षात ठेवा: युपीआय पिन टाकल्याने पैसे जातात, मिळत नाहीत",
      description: "पैसे मिळवण्यासाठी कधीही पिन टाकण्याची किंवा क्यूआर कोड स्कॅन करण्याची गरज नसते."
    },
    NEVER_SHARE_OTP_PIN: {
      title: "ओटीपी, पिन किंवा सीव्हीव्ही कोणाशीही शेअर करू नका",
      description: "बँकेचे कर्मचारी किंवा सरकारी अधिकारी कधीही तुमचा गोपनीय ओटीपी मागत नाहीत."
    },
    DO_NOT_CLICK: {
      title: "संदेशातील कोणत्याही लिंकवर क्लिक करू नका",
      description: "अनोळखी लिंक्स बनावट वेबसाइटवर नेऊन माहिती चोरू शकतात."
    },
    DO_NOT_REPLY: {
      title: "पाठवणाऱ्याला कोणतेही उत्तर देऊ नका",
      description: "उत्तर दिल्याने नंबर सक्रिय असल्याचे समजून अधिक धमक्या दिल्या जाऊ शकतात."
    },
    DELETE_AND_BLOCK: {
      title: "नंबर ब्लॉक करा आणि स्पॅम म्हणून नोंदवा",
      description: "मेसेजिंग अ‍ॅपमध्ये नंबर त्वरित ब्लॉक करा."
    },
    DO_NOT_PAY_OR_CALL: {
      title: "पैसे पाठवू नका आणि दिलेल्या नंबरवर बोलू नका",
      description: "भीतीपोटी कोणतेही पैसे देऊ नका."
    },
    UNINSTALL_UNKNOWN_APPS: {
      title: "संशयास्पद अ‍ॅप्स त्वरित काढून टाका",
      description: "फोनमधील अनोळखी एपीके किंवा अ‍ॅप्स त्वरित अनइन्स्टॉल करा."
    },
    FREEZE_NETBANKING: {
      title: "बँकेला नेटबँकिंग तात्पुरते बंद करण्याची विनंती करा",
      description: "पैसे जाण्यापासून वाचवण्यासाठी नेटबँकिंग त्वरित फ्रीज करा."
    }
  },
  kn: {
    REPORT_1930: {
      title: "ತಕ್ಷಣವೇ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ",
      description: "ತಡಮಾಡದೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ. ಹಣ ಹಿಂಪಡೆಯಲು ಮೊದಲ ೨ ರಿಂದ ೩ ಗಂಟೆಗಳು ಅತ್ಯಂತ ನಿರ್ಣಾಯಕ."
    },
    CALL_BANK: {
      title: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ತಿಳಿಸಿ",
      description: "ಖಾತೆ ಅಥವಾ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಲು ಬ್ಯಾಂಕ್ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ. ಸಂದೇಶದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸಬೇಡಿ."
    },
    REPORT_PORTAL: {
      title: "cybercrime.gov.in ನಲ್ಲಿ ಅಧಿಕೃತ ದೂರು ದಾಖಲಿಸಿ",
      description: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವಹಿವಾಟು ಐಡಿ ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳೊಂದಿಗೆ ದೂರು ನೀಡಿ."
    },
    REPORT_SANCHAR_SAATHI: {
      title: "ಸಂಚಾರ್ ಸಾಥಿ (ಚಕ್ಷು) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ನೀಡಿ",
      description: "ವಂಚಕರ ಸಿಮ್ ಕಾರ್ಡ್ ರದ್ದುಗೊಳಿಸಲು ಚಕ್ಷು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಂಖ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ."
    },
    SAVE_EVIDENCE: {
      title: "ಎಲ್ಲಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಮತ್ತು ವಹಿವಾಟು ವಿವರಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ",
      description: "ಎಸ್ಎಂಎಸ್, ಚಾಟ್ ಅಥವಾ ಪಾವತಿ ರಸೀದಿಗಳನ್ನು ಅಳಿಸಬೇಡಿ. ದಿನಾಂಕ ಮತ್ತು ಸಮಯದ ಪುರಾವೆಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ."
    },
    CHANGE_PASSWORD: {
      title: "ಬ್ಯಾಂಕಿಂಗ್, ಇಮೇಲ್ ಮತ್ತು ಯುಪಿಐ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ತಕ್ಷಣ ಬದಲಾಯಿಸಿ",
      description: "ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಹೊಸ ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ."
    },
    ENABLE_2FA: {
      title: "ಖಾತೆಗಳಿಗೆ ದ್ವಿಮುಖ ದೃಢೀಕರಣ (2FA) ಸಕ್ರಿಯಗೊಳಿಸಿ",
      description: "ಹೆಚ್ಚುವರಿ ಸುರಕ್ಷತೆಗಾಗಿ ಎರಡು ಹಂತದ ಪರಿಶೀಲನೆ ಆನ್ ಮಾಡಿ."
    },
    DECLINE_COLLECT_REQUEST: {
      title: "ಯುಪಿಐ ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಕಲೆಕ್ಟ್ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ (Decline)",
      description: "ಯುಪಿಐ ಅಪ್ಲಿಕೇಶನ್ ತೆರೆದು Decline ಒತ್ತಿ. ಅನಿರೀಕ್ಷಿತ ವಿನಂತಿಗಳನ್ನು ಎಂದಿಗೂ ಅಂಗೀಕರಿಸಬೇಡಿ."
    },
    NO_PIN_TO_RECEIVE: {
      title: "ನೆನಪಿಡಿ: ಯುಪಿಐ ಪಿನ್ ನಮೂದಿಸಿದರೆ ಹಣ ಹೋಗುತ್ತದೆ, ಬರುವುದಿಲ್ಲ",
      description: "ಹಣ ಸ್ವೀಕರಿಸಲು ಯುಪಿಐ ಪಿನ್ ಹಾಕುವ ಅಥವಾ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಗತ್ಯವಿರುವುದಿಲ್ಲ."
    },
    NEVER_SHARE_OTP_PIN: {
      title: "ಒಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಸಿವಿವಿ ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ",
      description: "ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ನಿಮ್ಮ ಒಟಿಪಿ ಅಥವಾ ಕಾರ್ಡ್ ಸಿವಿವಿ ಕೇಳುವುದಿಲ್ಲ."
    },
    DO_NOT_CLICK: {
      title: "ಸಂದೇಶದಲ್ಲಿರುವ ಯಾವುದೇ ಲಿಂಕ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ",
      description: "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಕರೆದೊಯ್ದು ಮಾಹಿತಿ ಕದಿಯಬಹುದು."
    },
    DO_NOT_REPLY: {
      title: "ಕಳುಹಿಸಿದವರಿಗೆ ಯಾವುದೇ ಪ್ರತ್ಯುತ್ತರ ನೀಡಬೇಡಿ",
      description: "ಉತ್ತರ ನೀಡಿದರೆ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ತಿಳಿದು ಹೆಚ್ಚು ಬೆದರಿಕೆ ಹಾಕಬಹುದು."
    },
    DELETE_AND_BLOCK: {
      title: "ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಸ್ಪ್ಯಾಮ್ ಎಂದು ಗುರುತಿಸಿ",
      description: "ನಿಮ್ಮ ಸಂದೇಶ ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ."
    },
    DO_NOT_PAY_OR_CALL: {
      title: "ಹಣ ನೀಡಬೇಡಿ ಮತ್ತು ಸಂದೇಶದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ",
      description: "ಹೆದರಿಕೆಯಿಂದ ಯಾವುದೇ ಹಣ ವರ್ಗಾವಣೆ ಮಾಡಬೇಡಿ."
    },
    UNINSTALL_UNKNOWN_APPS: {
      title: "ಅನುಮಾನಾಸ್ಪದ ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು ತಕ್ಷಣ ಅಸ್ಥಾಪಿಸಿ (Uninstall)",
      description: "ಫೋನ್ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿರುವ ಅಪರಿಚಿತ ಎಪಿಕೆಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆದುಹಾಕಿ."
    },
    FREEZE_NETBANKING: {
      title: "ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಸ್ಥಗಿತಗೊಳಿಸಲು ಬ್ಯಾಂಕ್‌ಗೆ ವಿನಂತಿಸಿ",
      description: "ಅನಧಿಕೃತ ವಹಿವಾಟು ತಡೆಯಲು ಇಂಟರ್ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಅನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ಫ್ರೀಜ್ ಮಾಡಿ."
    }
  }
};
