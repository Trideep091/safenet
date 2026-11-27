import { SampleItem } from "@/types";

export const SAMPLE_ITEMS: SampleItem[] = [
  {
    id: "sample_electricity",
    label: "Electricity Disconnection",
    category: "ELECTRICITY_BILL",
    channel: "text",
    content: "Dear consumer, your electricity power will be disconnected tonight at 9:30 pm from electricity office because your previous month bill was not updated. Please immediately contact our power officer 9876543210. Thank you."
  },
  {
    id: "sample_kyc",
    label: "SBI Netbanking Blocked",
    category: "FAKE_KYC",
    channel: "text",
    content: "Dear Customer, your State Bank of India account KYC has expired. Your netbanking access will be suspended within 24 hours. Click http://sbi-kyc-verification.xyz to update Aadhaar immediately."
  },
  {
    id: "sample_upi",
    label: "UPI Cashback Reward",
    category: "UPI_COLLECT_FRAUD",
    channel: "text",
    content: "Congratulations! You have received a cashback reward of Rs 2,450 from PhonePe. Accept the collect request on your UPI app and enter your UPI PIN to claim money into your bank account."
  },
  {
    id: "sample_indiapost",
    label: "India Post Parcel Held",
    category: "PARCEL_DELIVERY",
    channel: "text",
    content: "India Post: Your package IN83726194 is held at our distribution center due to incorrect address information. Please pay redelivery fee of Rs 25 at http://indiapost-update-parcel.top/track to resume shipment."
  },
  {
    id: "sample_digital_arrest",
    label: "CBI Narcotics Arrest",
    category: "DIGITAL_ARREST",
    channel: "text",
    content: "Notice from Mumbai Police and Central Bureau of Investigation (CBI): A courier sent from Taiwan in your name has been seized containing 140 grams of MDMA drugs. A non-bailable arrest warrant has been issued. Connect on Skype video call immediately for digital interrogation."
  },
  {
    id: "sample_job",
    label: "YouTube Video Like Task",
    category: "JOB_SCAM",
    channel: "text",
    content: "Work from home part-time opportunity: Earn Rs 3,500 to Rs 8,000 daily by simply liking YouTube videos and rating Google Maps locations. No experience required. Join our official Telegram task group to receive immediate daily payouts."
  },
  {
    id: "sample_legit_bank",
    label: "Legit Bank Alert",
    category: "LEGIT_TRANSACTION",
    channel: "text",
    content: "Rs 1,200.00 debited from A/c XX4821 on 28-Nov-26 via UPI Ref 432819204812. If not done by you, forward this SMS to 9223008333 or call 18002584455 to block your card."
  },
  {
    id: "sample_legit_irctc",
    label: "Legit IRCTC Ticket",
    category: "LEGIT_BOOKING",
    channel: "text",
    content: "PNR: 2847193021, Train 12301 RAJDHANI EXP, 05-DEC-26, 2A, NDLS to HWH. Charting status: Confirmed. Coach B2 Berth 34. Check live running status on official IRCTC Rail Connect app."
  },
  {
    id: "sample_email_tax",
    label: "Fake Income Tax Refund",
    category: "EMAIL_PHISHING",
    channel: "email",
    content: "Dear Taxpayer, We have completed calculation of your tax assessment for FY 2025-26. An excess refund of Rs 42,850 is ready to be credited to your bank account. Please verify your netbanking username and password on the portal below to process your direct credit refund.",
    emailMetadata: {
      subject: "Urgent: Income Tax Refund Confirmation for Assessment Year 2025-26",
      from: "Income Tax Department <it-refund-portal@gmail.com>",
      replyTo: "refund-support@tax-incometax-filing.xyz"
    }
  },
  {
    id: "sample_email_sbi",
    label: "SBI Security Verification",
    category: "EMAIL_PHISHING",
    channel: "email",
    content: "Dear Valued Customer, Our automated security system detected an unauthorized login attempt on your YONO SBI netbanking account from an unrecognized IP address. To prevent permanent deactivation of your accounts, please verify your credentials immediately.",
    emailMetadata: {
      subject: "Important Notice: Immediate Security Verification Required for YONO Account",
      from: "State Bank of India <notifications@onlinesbi-alerts-security.click>",
      replyTo: "security@onlinesbi-alerts-security.click"
    }
  }
];
