"use client";

import React, { useState } from "react";
import { X, Copy, WhatsappLogo, Check } from "@phosphor-icons/react";
import { AnalysisResponse, LanguageCode } from "@/types";

interface WhatsAppShareModalProps {
  result: AnalysisResponse;
  onClose: () => void;
  lang?: LanguageCode;
}

export const WhatsAppShareModal: React.FC<WhatsAppShareModalProps> = ({
  result,
  onClose,
  lang = "en",
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const categoryHuman = result.category.replace(/_/g, " ").toUpperCase();
  const shareMessage =
    result.share_text ||
    `Security Alert: I verified a suspicious ${categoryHuman} message on SafeNet (safenet.in). ` +
    `It was flagged as ${result.risk_level.toUpperCase()} risk. ` +
    `Please be cautious: never enter your UPI PIN to receive money, do not click on unknown links, and never share OTPs. ` +
    `If you ever face cyber fraud or unauthorized debits, dial the National Cyber Crime Helpline 1930 immediately or visit cybercrime.gov.in.`;

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    shareMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1C1B18]/60 flex items-center justify-center p-4">
      <div className="border border-[#1C1B18] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] rounded-sm max-w-lg w-full flex flex-col">
        {/* Header */}
        <div className="px-5 py-3 border-b border-[#D8D2C5] dark:border-[#36332E] flex items-center justify-between bg-[#F3EFE6] dark:bg-[#2C2925]">
          <div className="flex items-center gap-2">
            <WhatsappLogo size={20} className="text-[#1F4D3A] dark:text-[#4ADE80]" />
            <h3 className="font-serif font-bold text-base text-[#1C1B18] dark:text-[#EDE8DF]">
              Warn Family and Friends
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] rounded-sm text-[#1C1B18] dark:text-[#EDE8DF]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mb-3 leading-relaxed">
            Sharing verified warning messages helps protect elderly family members and friends who may be targeted by similar scams.
          </p>
          <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#181715] p-4 text-xs font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm leading-relaxed mb-4">
            {shareMessage}
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 py-3 border-t border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="border border-[#1F4D3A] dark:border-[#4ADE80] text-[#1F4D3A] dark:text-[#4ADE80] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy text"}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1F4D3A] hover:bg-[#16392B] dark:bg-[#2B6A50] dark:hover:bg-[#388466] text-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <WhatsappLogo size={16} />
            Open WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
