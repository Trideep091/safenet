import re
from typing import Dict, Any, List, Tuple, Optional


class TextScamAnalyzer:
    """Rules-based text scam analyzer covering native Indic scripts and romanized Hinglish/Benglish/Kanglish."""

    def __init__(self):
        # 1. Category patterns with regexes across English, Romanized Indic, Devanagari, Bengali, and Kannada
        self.category_patterns = {
            "FAKE_KYC": [
                r'(?i)\b(kyc\s*(update\w*|pending|block\w*|expir\w*|deactivat\w*|verif\w*)|pan\s*card\s*link\w*|aadhaar\s*link\w*)\b',
                r'(?i)\b(account\s*(will\s*be\s*)?(block\w*|suspend\w*|deactivat\w*|closed)\s*(today|within\s*\d+\s*(hours?|hrs?)))\b',
                r'(?i)\b(khata\s*(band|block)\s*(ho\s*jayega|hoga)|kyc\s*karaye|kyc\s*nahi\s*kiya)\b',
                # Devanagari (Hindi / Marathi)
                r'(केवाईसी\s*(अपडेट|पेंडिंग|सत्यापन|ब्लॉक))',
                r'(खाता\s*(ब्लॉक|बंद)\s*(हो\s*जाएगा|किया\s*जाएगा|होईल))',
                r'(पैन\s*कार्ड\s*(लिंक|अपडेट))',
                # Bengali
                r'(কেওয়াইসি\s*(আপডেট|পেন্ডিং|ব্লক))',
                r'(অ্যাকাউন্ট\s*(ব্লক|বন্ধ)\s*হয়ে\s*যাবে)',
                # Kannada
                r'(ಕೆವೈಸಿ\s*(ನವೀಕರಿಸಿ|ಬಾಕಿ|ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ))',
                r'(ಖಾತೆ\s*(ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ|ಮುಚ್ಚಲಾಗುತ್ತದೆ))',
            ],
            "ELECTRICITY_BILL": [
                r'(?i)\b(electricity|power|bijli|vidyut)\b.*?\b(disconnect\w*|cutoff|cut\s*off|cut|suspend\w*|kat\w*|band\w*|overdue)\b',
                r'(?i)\b(power|electricity)\s*will\s*be\s*(disconnect\w*|cut\w*)\s*(tonight|today|at\s*\d+)',
                r'(?i)\b(call|contact)\s*(electricity|power)\s*officer\b',
                r'(?i)\b(previous\s*month\s*bill\s*not\s*updated|update\s*your\s*electricity\s*bill)\b',
                # Devanagari (Hindi / Marathi)
                r'(बिजली\s*(?:बिल|कनेक्शन|पावर)?\s*.*(?:काट|कट|बंद|डिस्कनेक्ट))',
                r'(विद्युत\s*(?:पुरवठा|कनेक्शन|बिल)?\s*.*(?:खंडित|कापला|बंद))',
                # Bengali
                r'(বিদ্যুৎ\s*(?:সংযোগ|বিল)?\s*.*(?:বিচ্ছিন্ন|কেটে\s*দেওয়া|কাটা))',
                # Kannada
                r'(ವಿದ್ಯುತ್\s*(?:ಸಂಪರ್ಕ|ಬಿಲ್)?\s*.*(?:ಕಡಿತ|ರದ್ದು|ಸ್ಥಗಿತ))',
            ],
            "UPI_COLLECT_FRAUD": [
                r'(?i)\b(enter\s*(?:upi)?\s*pin\s*to\s*(?:receive|credit|claim|get)|pin\s*daal\s*kar\s*(?:paise|cash))\b',
                r'(?i)\b(collect\s*request\s*(?:of\s*rs|accept|approve)?|claim\s*refund|cashback\s*(?:of\s*rs|\d+))\b',
                r'(?i)\b(receive\s*(?:money|cash)\s*.*(?:upi|pin|collect))\b',
                r'(?i)\b(upi\s*pin\s*to\s*(?:receive|claim|get)\s*money)\b',
                # Devanagari (Hindi / Marathi)
                r'(?:पैसे|रुपये|कॅशबॅक|कॅश)?\s*.*(?:कलेक्ट\s*रिक्वेस्ट|पिन\s*दर्ज\s*करें|पिन\s*डालें|पिन\s*टाका)',
                r'(कलेक्ट\s*रिक्वेस्ट\s*(?:स्वीकार|accept)\s*करें)',
                # Bengali
                r'(?:টাকা|ক্যাশব্যাক)?\s*.*(?:ইউপিআই\s*পিন\s*দিন|কালেক্ট\s*রিকোয়েস্ট|পিন\s*দিন)',
                # Kannada
                r'(?:ಹಣ|ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್)?\s*.*(?:ಯುಪಿಐ\s*ಪಿನ್\s*(?:ನಮೂದಿಸಿ|ಹಾಕಿ)|ಕಲೆಕ್ಟ್\s*ವಿನಂತಿ)',
            ],
            "MALICIOUS_QR": [
                r'(?i)^upi://pay\?',
                r'(?i)\b(scan\s*(?:this)?\s*qr\s*(?:code)?\s*.*(?:receive|get|credit|claim|paytm|phonepe))\b',
                r'(क्यूआर\s*कोड\s*स्कैन\s*.*(?:पैसे|पिन)|কিউআর\s*কোড\s*স্ক্যান\s*.*(?:টাকা|পিন)|ಕ್ಯೂಆರ್\s*ಕೋಡ್\s*ಸ್ಕ್ಯಾನ್)',
            ],
            "PARCEL_DELIVERY": [
                r'(?i)\b(package|parcel|shipment|courier)\b.*?\b(hold|pending|undelivered|customs|failed|held)\b',
                r'(?i)\b(india\s*post|speed\s*post|delhivery|bluedart)\b.*?\b(package|address|fee\s*due|track|parcel)\b',
                r'(?i)\b(pay\s*(?:rs\.?|inr)?\s*\d+\s*(?:redelivery|customs?|clearance|fee|delivery))\b',
                r'(?i)\b(parcel\s*(roka\s*gaya|fas\s*gaya|deliver\s*nahi\s*hua))\b',
                # Devanagari
                r'(पार्सल|कूरियर|स्पीड\s*पोस्ट)\s*.*(अटक|रोक|शुल्क|डिलिव्हरी)',
                # Bengali
                r'(পার্সেল|কুরিয়ার|স্পিড\s*পোস্ট)\s*.*(আটকে|ডেলিভারি|ফি)',
                # Kannada
                r'(ಪಾರ್ಸೆಲ್|ಕೊರಿಯರ್)\s*.*(ತಡೆಹಿಡಿಯಲಾಗಿದೆ|ಶುಲ್ಕ|ವಿತರಣೆ)',
            ],
            "LOTTERY_PRIZE": [
                r'(?i)\b(congratulations?|winner|won)\b.*?\b(lottery|lucky\s*draw|kbc|kaun\s*banega\s*crorepati|prize)\b',
                r'(?i)\b(won\s*(?:rs\.?|inr|\$)?\s*\d+[\d,]*\s*(lakhs?|crores?|thousand)?)\b',
                r'(?i)\b(kbc\s*(head\s*office|lottery|winner\s*list))\b',
                r'(?i)\b(claim\s*(prize|money|car|reward)\s*.*contact\s*(whatsapp|officer))\b',
                # Devanagari
                r'(बधाई\s*हो|विजेता|लॉटरी|केबीसी|इनाम\s*(जीता|मिळाला))',
                # Bengali
                r'(অভিনন্দন|লটারি|পুরস্কার|বিজয়ী)',
                # Kannada
                r'(ಅಭಿನಂದನೆಗಳು|ಲಾಟರಿ|ಬಹುಮಾನ|ಗೆದ್ದಿದ್ದೀರಿ)',
            ],
            "JOB_SCAM": [
                r'(?i)\b(part[\s-]*time\s*job|work\s*from\s*home|daily\s*income|earn\s*daily\s*(?:rs\.?|inr)?\s*\d+)\b',
                r'(?i)\b(like\s*youtube\s*videos?|telegram\s*(task|group|channel)|review\s*google\s*maps?)\b.*?\b(earn|paid|money)\b',
                r'(?i)\b(prepaid\s*task|crypto\s*task|commission\s*job)\b',
                r'(?i)\b(ghar\s*baithe\s*(paise\s*kamaye|kamaye|roj\s*kamaye))\b',
                # Devanagari
                r'(घर\s*बैठे\s*(पैसे\s*कमाएं|काम\s*करें)|पार्ट\s*टाइम\s*जॉब|टास्क\s*पूरा\s*करें)',
                # Bengali
                r'(ঘরে\s*বসে\s*(টাকা\s*রোজগার|কাজ)|পার্ট\s*টাইম\s*কাজ)',
                # Kannada
                r'(ಮನೆಯಿಂದಲೇ\s*ಕೆಲಸ|ಭಾಗಶಃ\s*ಸಮಯದ\s*ಉದ್ಯೋಗ|ದಿನಕ್ಕೆ\s*ಗಳಿಸಿ)',
            ],
            "DIGITAL_ARREST": [
                r'(?i)\b(cbi|mumbai\s*police|delhi\s*police|cyber\s*crime\s*branch|narcotics\s*control\s*bureau|ncb|ed\s*office)\b',
                r'(?i)\b(digital\s*arrest|arrest\s*warrant|money\s*laundering|illegal\s*parcel|taiwan\s*parcel|drugs\s*found)\b',
                r'(?i)\b(stay\s*on\s*skype|video\s*call\s*investigation|do\s*not\s*disconnect\s*call|court\s*order)\b',
                # Devanagari
                r'(डिजिटल\s*अरेस्ट|गिरफ्तारी\s*वारंट|नारकोटिक्स|मनी\s*लॉन्ड्रिंग|सीबीआई|पोलीस)',
                # Bengali
                r'(ডিজিটাল\s*অ্যারেস্ট|গ্রেফতারি\s*পরোয়ানা|নারকোটিক্স|সিবিআই|পুলিশ)',
                # Kannada
                r'(ಡಿಜಿಟಲ್\s*ಬಂಧನ|ವಾರಂಟ್|ನಾರ್ಕೋಟಿಕ್ಸ್|ಸಿಬಿಐ|ಪೊಲೀಸ್)',
            ],
            "PREDATORY_LOAN_APK": [
                r'(?i)\b(instant\s*loan|loan\s*without\s*cibil|no\s*documents?\s*loan|approve\s*in\s*5\s*minutes?)\b',
                r'(?i)\b(download\s*apk|install\s*app\s*for\s*loan|7\s*days\s*loan)\b',
                r'(?i)\b(turant\s*loan|bina\s*cibil\s*loan|aasan\s*loan)\b',
                # Devanagari
                r'(तुरंत\s*लोन|बिना\s*सिबिल\s*लोन|आसान\s*कर्ज)',
                # Bengali
                r'(তাত্ক্ষণিক\s*ঋণ|সহজ\s*লোন|বিনা\s*কাগজে\s*ঋণ)',
                # Kannada
                r'(ತಕ್ಷಣದ\s*ಸಾಲ|ದಾಖಲೆಗಳಿಲ್ಲದ\s*ಸಾಲ)',
            ],
            "FAKE_BANK_LINK": [
                r'(?i)\b(sbi|hdfc|icici|axis|pnb|bob|kotak|canara)\b.*?\b(netbanking|rewards?|points?|update\s*details|login)\b',
                r'(?i)\b(reward\s*points?\s*worth\s*(?:rs\.?|inr)?\s*\d+\s*(expire|redeem))\b',
                r'(रिवॉर्ड\s*पॉइंट्स?|नेट\s*बैंकिंग\s*लॉगिन|রিওয়ার্ড\s*পয়েন্ট|ರಿವಾರ್ಡ್\s*ಅಂಕಗಳು)',
            ]
        }

        # 2. General urgency indicators
        self.urgency_patterns = [
            r'(?i)\b(within\s*\d+\s*(hours?|hrs?|mins?|minutes?)|tonight\s*(?:by\s*\d+|at\s*\d+)?|today\s*itself|immediately|urgent(ly)?|last\s*chance)\b',
            r'(?i)\b(turant|aaj\s*raat|jaldi|abhi)\b',
            r'(तुरंत|आज\s*रात|त्वरित|অবিলম্বে|শীঘ্রই|ತಕ್ಷಣ)',
        ]

        # 3. Credential harvesting patterns
        self.credential_patterns = [
            r'(?i)\b(enter|share|submit|verify|provide)\s*(?:your)?\s*(?:upi)?\s*(otp|password|pin|mpin|cvv|card\s*number|netbanking\s*password)\b',
            r'(?i)\b(otp\s*bheje|pin\s*bataye|password\s*share|pin\s*daal)\b',
            r'(ओटीपी|पिन|पासवर्ड|সিভিভি|ಪಾಸ್‌ವರ್ಡ್)',
        ]

    def detect_language(self, text: str) -> str:
        """Detect whether text is predominantly English/Romanized or an Indic native script."""
        dev_count = len(re.findall(r'[\u0904-\u0939\u093D-\u0963\u0970-\u097F]', text))
        bn_count = len(re.findall(r'[\u0980-\u09FF]', text))
        kn_count = len(re.findall(r'[\u0C80-\u0CFF]', text))

        counts = {"hi": dev_count, "bn": bn_count, "kn": kn_count}
        top_lang = max(counts, key=counts.get)
        if counts[top_lang] > 0:
            return top_lang
        return "en"

    def analyze(self, text: str) -> Dict[str, Any]:
        """Analyze message text against heuristic patterns."""
        if not text or not text.strip():
            return {
                "category": "OTHER",
                "score": 0,
                "matches": [],
                "urgency_detected": False,
                "credential_harvesting": False,
                "language": "en"
            }

        lang = self.detect_language(text)
        category_scores: Dict[str, int] = {}
        category_matches: Dict[str, List[str]] = {}

        # 1. Evaluate categories
        for cat, patterns in self.category_patterns.items():
            score = 0
            matches = []
            for pat in patterns:
                found = re.findall(pat, text)
                if found:
                    score += 55
                    if isinstance(found[0], tuple):
                        matches.append(" ".join(filter(None, found[0])))
                    else:
                        matches.append(str(found[0]))
            if score > 0:
                category_scores[cat] = min(score, 100)
                category_matches[cat] = matches

        # 2. Check urgency
        urgency_detected = False
        for upat in self.urgency_patterns:
            if re.search(upat, text):
                urgency_detected = True
                break

        # 3. Check credential harvesting
        credential_harvesting = False
        for cpat in self.credential_patterns:
            if re.search(cpat, text):
                credential_harvesting = True
                break

        # Determine primary category and base score
        if category_scores:
            primary_cat = max(category_scores, key=category_scores.get)
            base_score = category_scores[primary_cat]
            all_matches = category_matches.get(primary_cat, [])
        else:
            primary_cat = "OTHER"
            base_score = 0
            all_matches = []

        # Boost score with cross-cutting threat indicators
        final_score = base_score
        if urgency_detected:
            final_score += 15
        if credential_harvesting:
            final_score += 25

        return {
            "category": primary_cat,
            "score": min(final_score, 100),
            "category_scores": category_scores,
            "matches": all_matches,
            "urgency_detected": urgency_detected,
            "credential_harvesting": credential_harvesting,
            "language": lang
        }
