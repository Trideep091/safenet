"use client";

import React, { useState } from "react";
import { ImageSquare, UploadSimple, ArrowClockwise, Check } from "@phosphor-icons/react";
import { createWorker } from "tesseract.js";

interface ScreenshotTabProps {
  extractedText: string;
  onExtractedText: (text: string) => void;
  onUploadBackendOcr: (file: File) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const ScreenshotTab: React.FC<ScreenshotTabProps> = ({
  extractedText,
  onExtractedText,
  onUploadBackendOcr,
  onClear,
  isLoading,
}) => {
  const [ocrStatus, setOcrStatus] = useState<string>("");
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [ocrError, setOcrError] = useState<string | null>(null);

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
      const msg = err instanceof Error ? err.message : String(err);
      setOcrError(`Browser OCR failed (${msg}). You can also send the image to the backend OCR endpoint.`);
    } finally {
      setIsProcessing(false);
      setOcrStatus("");
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleImageFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-serif font-semibold text-xs text-[#1C1B18] flex items-center gap-1.5">
          <ImageSquare size={16} className="text-[#5C5952]" />
          Screenshot OCR (Extracts text from SMS, WhatsApp, or app screenshots):
        </span>
        {(extractedText || imagePreview) && (
          <button
            type="button"
            onClick={() => {
              setImagePreview(null);
              onClear();
            }}
            className="text-xs text-[#5C5952] hover:text-[#1C1B18] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Upload Target */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-[#D8D2C5] bg-[#FAF8F5] hover:bg-[#F3EFE6] p-6 text-center rounded-sm transition-colors cursor-pointer mb-4"
      >
        <input
          type="file"
          id="screenshot-upload"
          accept="image/*"
          onChange={handleFileInputChange}
          disabled={isProcessing || isLoading}
          className="hidden"
        />
        <label htmlFor="screenshot-upload" className="cursor-pointer block">
          <div className="w-10 h-10 mx-auto rounded-sm bg-[#F3EFE6] text-[#1F4D3A] flex items-center justify-center mb-2 border border-[#D8D2C5]">
            <UploadSimple size={20} />
          </div>
          <span className="font-serif font-bold text-xs text-[#1C1B18] block">
            Click to upload or drag and drop a screenshot
          </span>
          <span className="text-[11px] text-[#5C5952] mt-0.5 block">
            Client-side privacy: Tesseract.js processes the image directly inside your browser.
          </span>
        </label>
      </div>

      {/* OCR In-Progress Indicator */}
      {isProcessing && (
        <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-3 rounded-sm mb-4">
          <div className="flex items-center justify-between text-xs text-[#1C1B18] mb-1.5 font-mono">
            <span>{ocrStatus}</span>
            <span>{ocrProgress}%</span>
          </div>
          <div className="w-full bg-[#EAE5DA] h-2 rounded-sm overflow-hidden">
            <div
              className="bg-[#1F4D3A] h-2 transition-all duration-200"
              style={{ width: `${ocrProgress}%` }}
            />
          </div>
        </div>
      )}

      {ocrError && (
        <div className="border border-[#B04A12] bg-[#FDF2F2] p-3 text-xs text-[#B04A12] rounded-sm mb-4">
          {ocrError}
        </div>
      )}

      {/* Extracted Text Area */}
      {extractedText && (
        <div className="border border-[#2F6B4F] bg-[#FAF8F5] p-3 rounded-sm">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#2F6B4F] mb-1.5">
            <Check size={16} />
            EXTRACTED SCREENSHOT TEXT:
          </div>
          <textarea
            rows={4}
            value={extractedText}
            onChange={(e) => onExtractedText(e.target.value)}
            className="w-full border border-[#D8D2C5] bg-[#F3EFE6] p-2.5 text-xs font-mono text-[#1C1B18] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#1F4D3A]"
          />
          <span className="text-[11px] text-[#5C5952] mt-1 block">
            Review the recognized text above and click &quot;Check for threats&quot; to inspect it.
          </span>
        </div>
      )}
    </div>
  );
};
