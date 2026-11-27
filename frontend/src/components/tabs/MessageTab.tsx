"use client";

import React from "react";
import { ChatCircleDots, ArrowClockwise } from "@phosphor-icons/react";
import { SampleItem, LanguageCode } from "@/types";
import { SAMPLE_ITEMS } from "@/lib/samples";
import { translations } from "@/lib/i18n";

interface MessageTabProps {
  content: string;
  onChange: (value: string) => void;
  onSelectSample: (sample: SampleItem) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const MessageTab: React.FC<MessageTabProps> = ({
  content,
  onChange,
  onSelectSample,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const textSamples = SAMPLE_ITEMS.filter((s) => s.channel === "text");
  const t = translations[lang] || translations.en;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label
          htmlFor="message-input"
          className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] flex items-center gap-1.5"
        >
          <ChatCircleDots size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          {t.messageLabel}
        </label>
        {content && (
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

      <textarea
        id="message-input"
        rows={5}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.messagePlaceholder}
        className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-3 text-sm font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B] leading-relaxed resize-y"
      />

      <div className="flex items-center justify-between mt-2 text-xs text-[#5C5952] dark:text-[#9E988D]">
        <span className="font-mono">{content.length} characters</span>
        <span className="text-[11px]">
          Supports English, Hinglish, हिन्दी, বাংলা, मराठी, ಕನ್ನಡ
        </span>
      </div>

      {/* Try a sample buttons */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF] dark:border-[#36332E]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] block mb-2">
          {t.trySampleLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {textSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample)}
              disabled={isLoading}
              className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] text-[#1C1B18] dark:text-[#EDE8DF] text-xs px-2.5 py-1 rounded-sm font-sans transition-colors duration-150 disabled:opacity-50"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
