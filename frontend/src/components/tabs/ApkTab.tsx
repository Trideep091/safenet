"use client";

import React, { useState } from "react";
import { Package, UploadSimple, ArrowClockwise, WarningOctagon, ShieldCheck } from "@phosphor-icons/react";
import { LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";

interface ApkTabProps {
  onUploadApk: (file: File) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const ApkTab: React.FC<ApkTabProps> = ({
  onUploadApk,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const t = translations[lang] || translations.en;

  const handleFile = (file: File) => {
    setErrorMsg(null);
    if (!file.name.toLowerCase().endsWith(".apk")) {
      setErrorMsg("The selected file must be an Android application package with the .apk extension.");
      return;
    }
    if (file.size > 40 * 1024 * 1024) {
      setErrorMsg("The selected APK exceeds the maximum safe limit of 40 MB.");
      return;
    }
    setSelectedFile(file);
    onUploadApk(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] flex items-center gap-1.5">
          <Package size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          Inspect Android APK File for Malware and Predatory Loan Signatures:
        </span>
        {selectedFile && (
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

      <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mb-4 leading-relaxed">
        {t.apkInstructions}
      </p>

      {/* APK Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] hover:bg-[#F3EFE6] dark:hover:bg-[#282622] p-8 text-center rounded-sm transition-colors cursor-pointer mb-4"
      >
        <input
          type="file"
          id="apk-upload"
          accept=".apk"
          onChange={handleInputChange}
          className="hidden"
        />
        <label htmlFor="apk-upload" className="cursor-pointer block">
          <div className="w-12 h-12 mx-auto rounded-sm bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1F4D3A] dark:text-[#4ADE80] flex items-center justify-center mb-3 border border-[#D8D2C5] dark:border-[#36332E]">
            <Package size={28} />
          </div>
          <span className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF] block">
            {selectedFile ? selectedFile.name : "Click to select or drag and drop an Android .apk package"}
          </span>
          <span className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-1 block">
            Safe inspection only: SafeNet never executes APK code.
          </span>
          <span className="text-[11px] font-mono text-[#8C877D] dark:text-[#7A756B] mt-2 block">
            Maximum file size: 40 MB
          </span>
        </label>
      </div>

      {errorMsg && (
        <div className="border border-[#B04A12] bg-[#FDF2F2] dark:bg-[#341810] p-3 text-xs text-[#B04A12] dark:text-[#F87171] rounded-sm mb-4">
          {errorMsg}
        </div>
      )}

      {selectedFile && (
        <div className="border border-[#1F4D3A] dark:border-[#4ADE80] bg-[#FAF8F5] dark:bg-[#201E1B] p-3 rounded-sm flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 text-[#1F4D3A] dark:text-[#4ADE80]">
            <ShieldCheck size={18} />
            <span>PACKAGE READY FOR STATIC ANALYSIS</span>
          </div>
          <span className="text-[#5C5952] dark:text-[#9E988D]">
            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
          </span>
        </div>
      )}

      <div className="border border-[#E3DDCF] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm mt-4 text-xs text-[#5C5952] dark:text-[#9E988D] space-y-1.5 leading-relaxed">
        <span className="font-serif font-bold text-[#1C1B18] dark:text-[#EDE8DF] block">
          What SafeNet checks in APK packages:
        </span>
        <ul className="list-disc pl-4 space-y-1">
          <li>Dangerous SMS read, send, and receive permissions used for OTP interception.</li>
          <li>Accessibility service and System Alert Window (screen overlay) requests.</li>
          <li>Device Administrator elevation attempts preventing app uninstallation.</li>
          <li>Predatory instant-loan agreements and contacts scraping strings.</li>
        </ul>
      </div>
    </div>
  );
};
