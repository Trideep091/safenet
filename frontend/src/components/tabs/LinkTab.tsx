"use client";

import React from "react";
import { LinkSimple, ArrowClockwise } from "@phosphor-icons/react";

interface LinkTabProps {
  url: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const LinkTab: React.FC<LinkTabProps> = ({
  url,
  onChange,
  onClear,
  isLoading,
}) => {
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
          className="font-serif font-semibold text-xs text-[#1C1B18] flex items-center gap-1.5"
        >
          <LinkSimple size={16} className="text-[#5C5952]" />
          Paste suspicious website link or domain address:
        </label>
        {url && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-[#5C5952] hover:text-[#1C1B18] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            Clear
          </button>
        )}
      </div>

      <input
        id="url-input"
        type="text"
        value={url}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. http://sbi-kyc-update.xyz/login or bit.ly/3xyz..."
        className="w-full border border-[#D8D2C5] bg-[#FAF8F5] px-3 py-2.5 text-sm font-mono text-[#1C1B18] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D]"
      />

      <p className="text-xs text-[#5C5952] mt-2 leading-relaxed">
        SafeNet inspects URLs for suspicious TLDs (.xyz, .top, .cam), URL shorteners, punycode spoofing, IP hosts, and lookalike domains targeting Indian banks, UPI apps, and government portals. Safe analysis only: SafeNet never loads remote website contents or triggers malicious scripts.
      </p>

      {/* Sample Links */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] block mb-2">
          Test sample URLs:
        </span>
        <div className="flex flex-wrap gap-2">
          {sampleLinks.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(s.url)}
              disabled={isLoading}
              className="border border-[#D8D2C5] bg-[#F3EFE6] hover:bg-[#EAE5DA] text-[#1C1B18] text-xs px-2.5 py-1 rounded-sm font-sans transition-colors duration-150 disabled:opacity-50"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
