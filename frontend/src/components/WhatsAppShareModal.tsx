"use client";

import React, { useState } from "react";
import { X, Copy, WhatsappLogo, Check } from "@phosphor-icons/react";
import { AnalysisResponse } from "@/types";

interface WhatsAppShareModalProps {
  result: AnalysisResponse;
  onClose: () => void;
}

export const WhatsAppShareModal: React.FC<WhatsAppShareModalProps> = ({
  result,
  onClose,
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
      <div className="border border-[#1C1B18] bg-[#FAF8F5] rounded-sm max-w-lg w-full flex flex-col">
        {/* Header */}
        <div className="px-5 py-3 border-b border-[#D8D2C5] flex items-center justify-between bg-[#F3EFE6]">
          <div className="flex items-center gap-2">
            <WhatsappLogo size={20} className="text-[#1F4D3A]" />
            <h3 className="font-serif font-bold text-base text-[#1C1B18]">
              Warn Family and Friends
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-[#EAE5DA] rounded-sm text-[#1C1B18]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs text-[#5C5952] mb-3 leading-relaxed">
            Sharing verified warning messages helps protect elderly family members and friends who may be targeted by similar scams.
          </p>
          <div className="border border-[#D8D2C5] bg-[#F3EFE6] p-4 text-xs font-sans text-[#1C1B18] rounded-sm leading-relaxed mb-4">
            {shareMessage}
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 py-3 border-t border-[#D8D2C5] bg-[#F3EFE6] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="border border-[#1F4D3A] text-[#1F4D3A] hover:bg-[#EAE5DA] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy text"}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1F4D3A] hover:bg-[#16392B] text-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <WhatsappLogo size={16} />
            Open WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
