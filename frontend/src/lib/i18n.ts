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
    riskLow: "Low risk",
    riskMedium: "Medium risk",
    riskHigh: "High risk",
    riskCritical: "Critical risk",
    scoreLabel: "Threat score",
    reasonCodesTitle: "Why this was flagged",
    recommendedStepsTitle: "Immediate safety checklist",
    userStatePrompt: "What is your situation right now?",
    stateNotActed: "I have not acted",
    stateClicked: "I clicked or entered details",
    statePaid: "I transferred money",
    howItWorksTitle: "How a check works",
    whatToDoIfActedTitle: "What to do if you already acted",
    knownLimitsTitle: "Known limits of this tool",
    disclaimerText: "SafeNet is a free public-interest tool. A low-risk result does not guarantee that a message is genuine. Always confirm unexpected requests through official banking channels.",
    downloadComplaint: "Download complaint summary",
    shareWarning: "Warn family on WhatsApp",
    navCheck: "Analyze",
    navStats: "Live statistics",
    navAbout: "About SafeNet"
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
    riskLow: "कम जोखिम",
    riskMedium: "मध्यम जोखिम",
    riskHigh: "उच्च जोखिम",
    riskCritical: "गंभीर जोखिम",
    scoreLabel: "जोखिम अंक",
    reasonCodesTitle: "यह चेतावनी क्यों दिखाई गई",
    recommendedStepsTitle: "तुरंत करने योग्य सुरक्षा कदम",
    userStatePrompt: "इस समय आपकी स्थिति क्या है?",
    stateNotActed: "मैंने कुछ नहीं किया है",
    stateClicked: "मैंने लिंक खोला या जानकारी भरी",
    statePaid: "मैंने पैसे भेज दिए हैं",
    howItWorksTitle: "जांच कैसे काम करती है",
    whatToDoIfActedTitle: "यदि आप पहले ही कार्रवाई कर चुके हैं तो क्या करें",
    knownLimitsTitle: "इस टूल की सीमाएं",
    disclaimerText: "सेफनेट एक निःशुल्क जनहित सेवा है। कम जोखिम का मतलब यह नहीं है कि संदेश पूरी तरह सुरक्षित है। हमेशा अपने बैंक से सीधे पुष्टि करें।",
    downloadComplaint: "शिकायत का विवरण डाउनलोड करें",
    shareWarning: "व्हाट्सएप पर परिवार को सतर्क करें",
    navCheck: "जांचें",
    navStats: "आंकड़े",
    navAbout: "सेफनेट के बारे में"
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
    riskLow: "কম ঝুঁকি",
    riskMedium: "মাঝারি ঝুঁকি",
    riskHigh: "উচ্চ ঝুঁকি",
    riskCritical: "মারাত্মক ঝুঁকি",
    scoreLabel: "ঝুঁকির মাত্রা",
    reasonCodesTitle: "চিহ্নিত করার কারণসমূহ",
    recommendedStepsTitle: "জরুরি পদক্ষেপসমূহ",
    userStatePrompt: "বর্তমানে আপনার পরিস্থিতি কী?",
    stateNotActed: "আমি কিছু করিনি",
    stateClicked: "আমি লিঙ্কে ক্লিক করেছি বা তথ্য দিয়েছি",
    statePaid: "আমি টাকা পাঠিয়ে দিয়েছি",
    howItWorksTitle: "যাচাই কীভাবে কাজ করে",
    whatToDoIfActedTitle: "আপনি পদক্ষেপ নিয়ে থাকলে করণীয়",
    knownLimitsTitle: "এই প্ল্যাটফর্মের সীমাবদ্ধতা",
    disclaimerText: "সেফনেট একটি সম্পূর্ণ বিনামূল্যের জনস্বার্থমূলক সেবা। কম ঝুঁকি মানেই শতভাগ নিরাপত্তা নয়। প্রয়োজনে আপনার ব্যাংকে সরাসরি যোগাযোগ করুন।",
    downloadComplaint: "অভিযোগের সারসংক্ষেপ ডাউনলোড করুন",
    shareWarning: "হোয়াটসঅ্যাপে পরিবারকে সতর্ক করুন",
    navCheck: "যাচাই করুন",
    navStats: "পরিসংখ্যান",
    navAbout: "সেফনেট সম্পর্কে"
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
    riskLow: "कमी धोका",
    riskMedium: "मध्यम धोका",
    riskHigh: "उच्च धोका",
    riskCritical: "गंभीर धोका",
    scoreLabel: "धोका गुण",
    reasonCodesTitle: "धोका आढळण्याचे कारण",
    recommendedStepsTitle: "तातडीने करावयाच्या उपाययोजना",
    userStatePrompt: "सध्या आपली स्थिती काय आहे?",
    stateNotActed: "मी कोणतीही कृती केलेली नाही",
    stateClicked: "मी लिंक उघडली किंवा माहिती भरली",
    statePaid: "मी पैसे पाठवले आहेत",
    howItWorksTitle: "तपासणी कशी कार्य करते",
    whatToDoIfActedTitle: "तुम्ही आधीच कृती केली असल्यास काय करावे",
    knownLimitsTitle: "या प्रणालीच्या मर्यादा",
    disclaimerText: "सेफनेट हे लोकहितासाठी मोफत साधन आहे. कमी धोका याचा अर्थ संदेश संपूर्णपणे सुरक्षित आहे असा होत नाही. नेहमी आपल्या बँकेशी थेट संपर्क साधा.",
    downloadComplaint: "तक्रार सारांश डाउनलोड करा",
    shareWarning: "व्हॉट्सॲपवर कुटुंबियांना सावध करा",
    navCheck: "तपासा",
    navStats: "आकडेवारी",
    navAbout: "सेफनेट बद्दल"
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
    riskLow: "ಕಡಿಮೆ ಅಪಾಯ",
    riskMedium: "ಮಧ್ಯಮ ಅಪಾಯ",
    riskHigh: "ಹೆಚ್ಚಿನ ಅಪಾಯ",
    riskCritical: "ತೀವ್ರ ಅಪಾಯ",
    scoreLabel: "ಅಪಾಯ ಅಂಕಗಳು",
    reasonCodesTitle: "ಕಾರಣಗಳು",
    recommendedStepsTitle: "ತಕ್ಷಣದ ಸುರಕ್ಷತಾ ಹಂತಗಳು",
    userStatePrompt: "ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ ಏನು?",
    stateNotActed: "ನಾನು ಯಾವುದೇ ಕ್ರಮ ಕೈಗೊಂಡಿಲ್ಲ",
    stateClicked: "ನಾನು ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ ಅಥವಾ ವಿವರ ನಮೂದಿಸಿದ್ದೇನೆ",
    statePaid: "ನಾನು ಹಣ ವರ್ಗಾವಣೆ ಮಾಡಿದ್ದೇನೆ",
    howItWorksTitle: "ಪರಿಶೀಲನೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    whatToDoIfActedTitle: "ನೀವು ಈಗಾಗಲೇ ಕ್ರಮ ಕೈಗೊಂಡಿದ್ದರೆ ಏನು ಮಾಡಬೇಕು",
    knownLimitsTitle: "ಈ ಉಪಕರಣದ ಮಿತಿಗಳು",
    disclaimerText: "ಸೇಫ್‌ನೆಟ್ ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿಯ ಉಚಿತ ಸಾಧನವಾಗಿದೆ. ಕಡಿಮೆ ಅಪಾಯವೆಂದರೆ ಸಂದೇಶ ಸಂಪೂರ್ಣವಾಗಿ ಅಧಿಕೃತವೆಂದು ಅರ್ಥವಲ್ಲ. ಯಾವಾಗಲೂ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮೂಲಕ ನೇರವಾಗಿ ದೃಢೀಕರಿಸಿ.",
    downloadComplaint: "ದೂರು ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    shareWarning: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕುಟುಂಬವನ್ನು ಎಚ್ಚರಿಸಿ",
    navCheck: "ಪರಿಶೀಲಿಸಿ",
    navStats: "ಅಂಕಿಅಂಶಗಳು",
    navAbout: "ಸೇಫ್‌ನೆಟ್ ಬಗ್ಗೆ"
  }
};
