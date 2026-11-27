"use client";

import React from "react";
import { LinkSimple, ArrowClockwise } from "@phosphor-icons/react";
import { LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";

interface LinkTabProps {
  url: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const LinkTab: React.FC<LinkTabProps> = ({
  url,
  onChange,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const t = translations[lang] || translations.en;

  const sampleLinks = [
    { label: "Lookalike SBI Phishing", url: "http://sbi-kyc-verification.xyz/login.html" },
    { label: "Electricity Cutoff Link", url: "https://bijli-bill-payment.top/pay" },
    { label: "India Post Lookalike", url: "http://indiapost-update-parcel.top/track" },
    { label: "Official SBI (Allowlisted)", url: "https://onlinesbi.sbi" },
    { label: "Official Cybercrime (Allowlisted)", url: "https://cybercrime.gov.in" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label
          htmlFor="url-input"
          className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] flex items-center gap-1.5"
        >
          <LinkSimple size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          {t.linkLabel}
        </label>
        {url && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-[#5C5952] dark:text-[#9E988D] hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            {t.clearButton}
          </button>
        )}
      </div>

      <input
        id="url-input"
        type="text"
        value={url}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.linkPlaceholder}
        className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] px-3 py-2.5 text-sm font-mono text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B]"
      />

      <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-2 leading-relaxed">
        SafeNet inspects URLs for suspicious TLDs (.xyz, .top, .cam), URL shorteners, punycode spoofing, IP hosts, and lookalike domains targeting Indian banks, UPI apps, and government portals. Safe analysis only: SafeNet never loads remote website contents or triggers malicious scripts.
      </p>

      {/* Sample Links */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF] dark:border-[#36332E]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] block mb-2">
          {t.trySampleLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {sampleLinks.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(s.url)}
              disabled={isLoading}
              className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] text-[#1C1B18] dark:text-[#EDE8DF] text-xs px-2.5 py-1 rounded-sm font-sans transition-colors duration-150 disabled:opacity-50"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
