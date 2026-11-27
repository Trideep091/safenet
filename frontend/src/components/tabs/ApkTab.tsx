"use client";

import React, { useState } from "react";
import { Package, UploadSimple, ArrowClockwise, WarningOctagon, ShieldCheck } from "@phosphor-icons/react";

interface ApkTabProps {
  onUploadApk: (file: File) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const ApkTab: React.FC<ApkTabProps> = ({
  onUploadApk,
  onClear,
  isLoading,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
        <span className="font-serif font-semibold text-xs text-[#1C1B18] flex items-center gap-1.5">
          <Package size={16} className="text-[#5C5952]" />
          Inspect Android APK File for Malware and Predatory Loan Signatures:
        </span>
        {selectedFile && (
          <button
            type="button"
            onClick={() => {
              setSelectedFile(null);
              onClear();
            }}
            className="text-xs text-[#5C5952] hover:text-[#1C1B18] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-[#D8D2C5] bg-[#FAF8F5] hover:bg-[#F3EFE6] p-8 text-center rounded-sm transition-colors cursor-pointer mb-4"
      >
        <input
          type="file"
          id="apk-upload"
          accept=".apk"
          onChange={handleInputChange}
          disabled={isLoading}
          className="hidden"
        />
        <label htmlFor="apk-upload" className="cursor-pointer block">
          <div className="w-12 h-12 mx-auto rounded-sm bg-[#F3EFE6] text-[#1F4D3A] flex items-center justify-center mb-3 border border-[#D8D2C5]">
            <UploadSimple size={24} />
          </div>
          <span className="font-serif font-bold text-sm text-[#1C1B18] block">
            {selectedFile ? selectedFile.name : "Click to select or drag and drop an Android .apk package"}
          </span>
          <span className="text-xs text-[#5C5952] mt-1 block">
            Performs safe zip-level inspection for Accessibility Keyloggers, SMS OTP Interception, and Predatory Loan strings.
          </span>
          <span className="text-[11px] font-mono text-[#8C877D] mt-2 block">
            Max APK size: 40 MB. SAFE SANDBOX: The application is never executed or installed.
          </span>
        </label>
      </div>

      {errorMsg && (
        <div className="border border-[#B04A12] bg-[#FDF2F2] p-3 text-xs text-[#B04A12] rounded-sm mb-4">
          {errorMsg}
        </div>
      )}

      {/* Security Safety Card */}
      <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-3.5 rounded-sm text-xs leading-relaxed text-[#5C5952]">
        <div className="font-serif font-semibold text-[#1C1B18] mb-1 flex items-center gap-1">
          <ShieldCheck size={16} className="text-[#1F4D3A]" />
          What SafeNet inspects inside the APK:
        </div>
        <ul className="list-disc pl-4 space-y-1 mt-1 text-[11px]">
          <li><strong>Accessibility Service:</strong> Detects whether the app can record keystrokes or steal your UPI PIN.</li>
          <li><strong>SMS OTP Interception:</strong> Flags permissions that allow silent reading or sending of one-time passwords.</li>
          <li><strong>Contact Harassment:</strong> Checks if the app requests full address book and photo access for illegal loan recovery.</li>
          <li><strong>Predatory Loan Clauses:</strong> Matches strings for 7-day high-interest extortion loan apps.</li>
        </ul>
      </div>
    </div>
  );
};
