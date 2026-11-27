import pytest
from app.services.detector import ScamDetector
from app.services.url_analyzer import analyze_single_url, extract_urls, is_official_domain
from app.services.text_analyzer import TextScamAnalyzer
from app.services.email_analyzer import EmailScamAnalyzer, check_anchor_mismatch
from app.services.apk_analyzer import SafeApkInspector


@pytest.fixture
def detector():
    return ScamDetector()


@pytest.fixture
def text_analyzer():
    return TextScamAnalyzer()


@pytest.fixture
def email_analyzer():
    return EmailScamAnalyzer()


def test_electricity_scam(detector):
    text = "Dear consumer, your electricity power will be disconnected tonight at 9:30 pm because your previous month bill was not updated. Please contact power officer at 9876543210 immediately."
    res = detector.analyze("text", text)
    assert res["category"] == "ELECTRICITY_BILL"
    assert res["risk_level"] in ["high", "critical"]
    assert res["score"] >= 50
    assert any("1930" in num for num in res["emergency_numbers"])


def test_fake_kyc_scam(detector):
    text = "Dear customer, your SBI account KYC has expired. Your netbanking will be blocked within 24 hours. Click http://sbi-kyc-update.xyz to submit Aadhaar."
    res = detector.analyze("text", text)
    assert res["category"] in ["FAKE_KYC", "FAKE_BANK_LINK"]
    assert res["risk_level"] == "critical"
    assert res["score"] >= 75


def test_upi_collect_fraud(detector):
    text = "Dear customer, you have received a collect request of Rs 2500 on PhonePe. Please enter your UPI PIN to receive money in your bank account."
    res = detector.analyze("text", text)
    assert res["category"] == "UPI_COLLECT_FRAUD"
    assert res["risk_level"] in ["high", "critical"]


def test_digital_arrest_scam(detector):
    text = "This is Officer Sharma from Mumbai Police Crime Branch and Narcotics Control Bureau. A parcel in your name containing illegal narcotics has been seized in Cambodia. Stay on video call under digital arrest."
    res = detector.analyze("text", text)
    assert res["category"] == "DIGITAL_ARREST"
    assert res["risk_level"] in ["high", "critical"]


def test_indic_hindi_script(text_analyzer):
    hindi_text = "बिजली बिल अपडेट नहीं है, आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत संपर्क करें।"
    res = text_analyzer.analyze(hindi_text)
    assert res["category"] == "ELECTRICITY_BILL"
    assert res["language"] == "hi"


def test_indic_bengali_script(text_analyzer):
    bengali_text = "আপনার বিদ্যুৎ বিল বাকি আছে, সংযোগ বিচ্ছিন্ন করা হবে। বিদ্যুৎ কর্মকর্তার সাথে যোগাযোগ করুন।"
    res = text_analyzer.analyze(bengali_text)
    assert res["category"] == "ELECTRICITY_BILL"
    assert res["language"] == "bn"


def test_url_allowlist():
    assert is_official_domain("onlinesbi.sbi") is True
    assert is_official_domain("sbi.co.in") is True
    assert is_official_domain("cybercrime.gov.in") is True
    assert is_official_domain("incometax.gov.in") is True
    assert is_official_domain("sbi-kyc-portal.xyz") is False


def test_url_lookalike_and_suspicious_tld():
    res = analyze_single_url("https://sbi-netbanking-verification.xyz/login")
    assert res["score"] >= 70
    assert res["impersonated_brand"] == "sbi"
    assert res["suspicious_tld"] is True


def test_email_freemail_spoofing(email_analyzer):
    res = email_analyzer.analyze_fields(
        subject="Important Notice from Income Tax Department",
        from_header="Income Tax e-Filing <incometax-refund@gmail.com>",
        reply_to_header="refund-desk@outlook.com",
        body_text="Dear Taxpayer, your tax refund of Rs 45,000 is approved. Click to confirm bank details."
    )
    assert res["score"] >= 60
    assert any("FREEMAIL_IMPERSONATION" in ind for ind in res["indicators"])


def test_email_anchor_mismatch():
    mismatch = check_anchor_mismatch(
        href="http://hacker-server.top/steal",
        text="https://onlinesbi.sbi"
    )
    assert mismatch is not None
    assert "MISLEADING_HYPERLINK" in mismatch


def test_redos_protection(text_analyzer):
    large_payload = ("urgent kyc update account block " * 500) + " sbi "
    res = text_analyzer.analyze(large_payload)
    assert res["category"] == "FAKE_KYC"
