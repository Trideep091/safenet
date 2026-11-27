"use client";

import React, { useState } from "react";
import { ImageSquare, UploadSimple, ArrowClockwise, Check } from "@phosphor-icons/react";
import { createWorker } from "tesseract.js";
import { LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";

interface ScreenshotTabProps {
  extractedText: string;
  onExtractedText: (text: string) => void;
  onUploadBackendOcr: (file: File) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const ScreenshotTab: React.FC<ScreenshotTabProps> = ({
  extractedText,
  onExtractedText,
  onUploadBackendOcr,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const [ocrStatus, setOcrStatus] = useState<string>("");
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const t = translations[lang] || translations.en;

  const handleImageFile = async (file: File) => {
    setOcrError(null);
    setIsProcessing(true);
    setOcrProgress(0);
    setOcrStatus("Loading OCR engine in browser...");

    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    try {
      const worker = await createWorker("eng", 1, {
        logger: (m) => {
          if (m.status === "recognizing text") {
            setOcrStatus("Recognizing text from image...");
            setOcrProgress(Math.round((m.progress || 0) * 100));
          }
        },
      });

      setOcrStatus("Extracting words and numbers...");
      const ret = await worker.recognize(file);
      await worker.terminate();

      const text = ret.data.text.trim();
      if (!text) {
        setOcrError("No text could be extracted from this image. Please upload a higher resolution screenshot or type the text manually.");
      } else {
        onExtractedText(text);
      }
    } catch (err: unknown) {
      console.warn("Client-side Tesseract error, offering backend OCR fallback:", err);
      setOcrError("In-browser OCR encountered an issue. Falling back to backend OCR server...");
      onUploadBackendOcr(file);
    } finally {
      setIsProcessing(false);
      setOcrStatus("");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleImageFile(e.target.files[0]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] flex items-center gap-1.5">
          <ImageSquare size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          Optical Character Recognition (OCR) for Screenshots:
        </label>
        {(extractedText || imagePreview) && (
          <button
            type="button"
            onClick={() => {
              setImagePreview(null);
              setOcrError(null);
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
        {t.screenshotInstructions}
      </p>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] hover:bg-[#F3EFE6] dark:hover:bg-[#282622] p-8 text-center rounded-sm transition-colors cursor-pointer mb-4"
      >
        <input
          type="file"
          id="screenshot-upload"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
        />
        <label htmlFor="screenshot-upload" className="cursor-pointer block">
          <div className="w-12 h-12 mx-auto rounded-sm bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1F4D3A] dark:text-[#4ADE80] flex items-center justify-center mb-3 border border-[#D8D2C5] dark:border-[#36332E]">
            <UploadSimple size={24} />
          </div>
          <span className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF] block">
            Click to upload screenshot or drag and drop image here
          </span>
          <span className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-1 block">
            Supports PNG, JPEG, WEBP. Analyzed locally in your browser.
          </span>
        </label>
      </div>

      {/* Progress Indicator */}
      {isProcessing && (
        <div className="border border-[#1F4D3A] dark:border-[#4ADE80] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm mb-4">
          <div className="flex items-center justify-between text-xs font-mono mb-1.5 text-[#1F4D3A] dark:text-[#4ADE80]">
            <span>{ocrStatus}</span>
            <span>{ocrProgress}%</span>
          </div>
          <div className="w-full bg-[#EAE5DA] dark:bg-[#2C2925] h-1.5 rounded-sm overflow-hidden">
            <div
              className="bg-[#1F4D3A] dark:bg-[#4ADE80] h-full transition-all duration-200"
              style={{ width: `${ocrProgress}%` }}
            />
          </div>
        </div>
      )}

      {ocrError && (
        <div className="border border-[#B04A12] bg-[#FDF2F2] dark:bg-[#341810] p-3 text-xs text-[#B04A12] dark:text-[#F87171] rounded-sm mb-4">
          {ocrError}
        </div>
      )}

      {/* Extracted Text Result */}
      {extractedText && (
        <div className="border border-[#2F6B4F] dark:border-[#4ADE80] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-[#2F6B4F] dark:text-[#4ADE80] flex items-center gap-1.5">
              <Check size={16} />
              EXTRACTED TEXT FROM SCREENSHOT:
            </span>
            <span className="text-[11px] font-mono text-[#5C5952] dark:text-[#9E988D]">
              {extractedText.length} characters
            </span>
          </div>
          <textarea
            rows={5}
            value={extractedText}
            onChange={(e) => onExtractedText(e.target.value)}
            className="w-full border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] p-3 text-xs font-sans text-[#1C1B18] dark:text-[#EDE8DF] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] leading-relaxed resize-y"
          />
          <span className="text-[11px] text-[#5C5952] dark:text-[#9E988D] mt-2 block">
            You can edit or correct OCR typos in the box above, then click &quot;{t.analyzeButton}&quot; below.
          </span>
        </div>
      )}
    </div>
  );
};
