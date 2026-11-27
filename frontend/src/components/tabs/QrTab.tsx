"use client";

import React, { useState, useRef, useEffect } from "react";
import { QrCode, Camera, UploadSimple, StopCircle, ArrowClockwise, Check } from "@phosphor-icons/react";
import jsQR from "jsqr";
import { LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";

interface QrTabProps {
  payload: string;
  onDecoded: (decodedText: string) => void;
  onClear: () => void;
  isLoading: boolean;
  lang?: LanguageCode;
}

export const QrTab: React.FC<QrTabProps> = ({
  payload,
  onDecoded,
  onClear,
  isLoading,
  lang = "en",
}) => {
  const [scanning, setScanning] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [decodedSuccess, setDecodedSuccess] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const t = translations[lang] || translations.en;

  const stopCamera = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    setDecodedSuccess(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true");
        await videoRef.current.play();
        setScanning(true);
        scanFrame();
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Unable to access camera";
      setCameraError(`Camera permission error: ${errMsg}. Please allow camera access or upload a QR image.`);
      setScanning(false);
    }
  };

  const scanFrame = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      animationFrameRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    if (!ctx) {
      animationFrameRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: "dontInvert",
    });

    if (code && code.data) {
      onDecoded(code.data);
      setDecodedSuccess(true);
      stopCamera();
      return;
    }

    animationFrameRef.current = requestAnimationFrame(scanFrame);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCameraError(null);
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          onDecoded(code.data);
          setDecodedSuccess(true);
        } else {
          setCameraError("No readable QR code found in the uploaded image. Please ensure the code is clear and well-lit.");
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="font-serif font-semibold text-xs text-[#1C1B18] dark:text-[#EDE8DF] flex items-center gap-1.5">
          <QrCode size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          Scan or Upload QR Code to Inspect Destination:
        </label>
        {payload && (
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

      <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mb-4 leading-relaxed">
        {t.qrInstructions}
      </p>

      {/* Camera / Upload buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {!scanning ? (
          <button
            type="button"
            onClick={startCamera}
            disabled={isLoading}
            className="border border-[#1F4D3A] dark:border-[#4ADE80] bg-[#FAF8F5] dark:bg-[#201E1B] hover:bg-[#EAE5DA] dark:hover:bg-[#2C2925] text-[#1F4D3A] dark:text-[#4ADE80] px-4 py-3 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <Camera size={18} />
            Start live camera scanner
          </button>
        ) : (
          <button
            type="button"
            onClick={stopCamera}
            className="border border-[#8E1B1B] bg-[#8E1B1B] text-[#FAF8F5] px-4 py-3 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <StopCircle size={18} />
            Stop camera scanner
          </button>
        )}

        <label className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] hover:bg-[#EAE5DA] dark:hover:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] px-4 py-3 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer text-center">
          <UploadSimple size={18} className="text-[#5C5952] dark:text-[#9E988D]" />
          Upload QR image or screenshot
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Camera Viewport */}
      {scanning && (
        <div className="border border-[#1C1B18] bg-[#1C1B18] rounded-sm p-2 mb-4 text-center">
          <video
            ref={videoRef}
            className="w-full max-h-64 object-contain mx-auto rounded-sm"
          />
          <canvas ref={canvasRef} className="hidden" />
          <span className="text-xs font-mono text-[#FAF8F5] block mt-2">
            Position the QR code inside the camera frame
          </span>
        </div>
      )}

      {cameraError && (
        <div className="border border-[#B04A12] bg-[#FDF2F2] dark:bg-[#341810] p-3 text-xs text-[#B04A12] dark:text-[#F87171] rounded-sm mb-4">
          {cameraError}
        </div>
      )}

      {/* Decoded Output */}
      {payload && (
        <div className="border border-[#2F6B4F] dark:border-[#4ADE80] bg-[#FAF8F5] dark:bg-[#201E1B] p-3.5 rounded-sm">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#2F6B4F] dark:text-[#4ADE80] mb-1">
            <Check size={16} />
            DECODED QR PAYLOAD:
          </div>
          <p className="font-mono text-xs text-[#1C1B18] dark:text-[#EDE8DF] break-all bg-[#F3EFE6] dark:bg-[#2C2925] p-2 rounded-sm border border-[#D8D2C5] dark:border-[#36332E]">
            {payload}
          </p>
          <span className="text-[11px] text-[#5C5952] dark:text-[#9E988D] mt-1.5 block">
            Click &quot;{t.analyzeButton}&quot; below to analyze this payload against scam signatures and UPI fraud rules.
          </span>
        </div>
      )}

      {/* Sample QR payloads for testing */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF] dark:border-[#36332E]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] block mb-2">
          {t.trySampleLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onDecoded("upi://pay?pa=refund-officer@ybl&pn=PhonePe%20Refund%20Desk&am=3500&cu=INR")}
            className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] text-[#1C1B18] dark:text-[#EDE8DF] text-xs px-2.5 py-1 rounded-sm font-sans"
          >
            Fake Refund UPI QR (upi://pay)
          </button>
          <button
            type="button"
            onClick={() => onDecoded("http://sbi-kyc-verification.xyz/qr-login")}
            className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F] text-[#1C1B18] dark:text-[#EDE8DF] text-xs px-2.5 py-1 rounded-sm font-sans"
          >
            Phishing Web Link QR
          </button>
        </div>
      </div>
    </div>
  );
};
