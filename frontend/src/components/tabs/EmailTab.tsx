"use client";

import React, { useState } from "react";
import { UploadSimple, ArrowClockwise, FileText } from "@phosphor-icons/react";
import { SampleItem, LanguageCode } from "@/types";
import { SAMPLE_ITEMS } from "@/lib/samples";
import { translations } from "@/lib/i18n";

interface EmailTabProps {
  subject: string;
  onSubjectChange: (value: string) => void;
  fromHeader: string;
  onFromHeaderChange: (value: string) => void;
  replyTo: string;
  onReplyToChange: (value: string) => void;
  body: string;
  onBodyChange: (value: string) => void;
  onUploadEml: (file: File) => void;
  onSelectSample: (sample: SampleItem) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const EmailTab: React.FC<EmailTabProps> = ({
  subject,
  onSubjectChange,
  fromHeader,
  onFromHeaderChange,
  replyTo,
  onReplyToChange,
  body,
  onBodyChange,
  onUploadEml,
  onSelectSample,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const [mode, setMode] = useState<"paste" | "upload">("paste");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const emailSamples = SAMPLE_ITEMS.filter((s) => s.channel === "email");
  const t = translations[lang] || translations.en;

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onUploadEml(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onUploadEml(file);
    }
  };

  return (
    <div>
      {/* Mode Switch: Paste vs Upload .eml */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E3DDCF] dark:border-[#36332E]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("paste")}
            className={`text-xs px-3 py-1.5 rounded-sm font-sans transition-colors ${
              mode === "paste"
                ? "bg-[#1F4D3A] text-[#FAF8F5] font-semibold"
                : "bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] border border-[#D8D2C5] dark:border-[#36332E] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F]"
            }`}
          >
            Paste email details
          </button>
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={`text-xs px-3 py-1.5 rounded-sm font-sans transition-colors flex items-center gap-1.5 ${
              mode === "upload"
                ? "bg-[#1F4D3A] text-[#FAF8F5] font-semibold"
                : "bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] border border-[#D8D2C5] dark:border-[#36332E] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F]"
            }`}
          >
            <UploadSimple size={14} />
            Upload .eml file
          </button>
        </div>

        {(subject || fromHeader || body || selectedFile) && (
          <button
            type="button"
            onClick={() => {
              setSelectedFile(null);
              onClear();
            }}
            className="text-xs text-[#5C5952] dark:text-[#9E988D] hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            {t.clearButton}
          </button>
        )}
      </div>

      {mode === "paste" ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] block mb-1">
                {t.emailFromLabel}
              </label>
              <input
                type="text"
                value={fromHeader}
                onChange={(e) => onFromHeaderChange(e.target.value)}
                placeholder='e.g. State Bank of India <alert@gmail.com>'
                className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] px-3 py-2 text-xs font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B]"
              />
            </div>
            <div>
              <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] block mb-1">
                {t.emailReplyToLabel}
              </label>
              <input
                type="text"
                value={replyTo}
                onChange={(e) => onReplyToChange(e.target.value)}
                placeholder="e.g. support@scam-domain.xyz"
                className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] px-3 py-2 text-xs font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B]"
              />
            </div>
          </div>

          <div>
            <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] block mb-1">
              {t.emailSubjectLabel}
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => onSubjectChange(e.target.value)}
              placeholder="e.g. Urgent KYC Update: Your account will be suspended"
              className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] px-3 py-2 text-xs font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B]"
            />
          </div>

          <div>
            <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] block mb-1">
              {t.emailBodyLabel}
            </label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => onBodyChange(e.target.value)}
              placeholder="Paste email text, links, or instructions..."
              className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-3 text-sm font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] focus:border-transparent placeholder:text-[#8C877D] dark:placeholder:text-[#7A756B] leading-relaxed resize-y"
            />
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          className="border-2 border-dashed border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] hover:bg-[#F3EFE6] dark:hover:bg-[#282622] p-8 text-center rounded-sm transition-colors cursor-pointer"
        >
          <input
            type="file"
            id="eml-upload"
            accept=".eml,.msg,.txt"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="eml-upload" className="cursor-pointer block">
            <div className="w-12 h-12 mx-auto rounded-sm bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1F4D3A] dark:text-[#4ADE80] flex items-center justify-center mb-3 border border-[#D8D2C5] dark:border-[#36332E]">
              <FileText size={24} />
            </div>
            <span className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF] block">
              {selectedFile ? selectedFile.name : "Click to select or drag and drop an .eml email file"}
            </span>
            <span className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-1 block">
              Parses RFC 822 headers, display-name spoofing, SPF/DKIM flags, and hidden links.
            </span>
            <span className="text-[11px] font-mono text-[#8C877D] dark:text-[#7A756B] mt-2 block">
              Max file size: 10 MB. Safe analysis only: attachments are never executed.
            </span>
          </label>
        </div>
      )}

      {/* Try a sample email */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF] dark:border-[#36332E]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] block mb-2">
          {t.trySampleLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {emailSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => {
                setMode("paste");
                onSelectSample(sample);
              }}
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
