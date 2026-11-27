"use client";

import React, { useState, useRef, useEffect } from "react";
import { QrCode, Camera, UploadSimple, StopCircle, ArrowClockwise, Check } from "@phosphor-icons/react";
import jsQR from "jsqr";

interface QrTabProps {
  payload: string;
  onDecoded: (decodedText: string) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const QrTab: React.FC<QrTabProps> = ({
  payload,
  onDecoded,
  onClear,
  isLoading,
}) => {
  const [scanning, setScanning] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [decodedSuccess, setDecodedSuccess] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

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
    } catch (err) {
      setCameraError("Camera access was denied or is not supported in this browser. Please use the image upload option instead.");
      setScanning(false);
    }
  };

  const scanFrame = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      animationFrameRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: "dontInvert",
    });

    if (code && code.data) {
      stopCamera();
      setDecodedSuccess(true);
      onDecoded(code.data);
      return;
    }

    animationFrameRef.current = requestAnimationFrame(scanFrame);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          setDecodedSuccess(true);
          onDecoded(code.data);
        } else {
          setCameraError("Could not locate or decode a valid QR code in the uploaded image. Please try a clearer screenshot.");
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-serif font-semibold text-xs text-[#1C1B18] flex items-center gap-1.5">
          <QrCode size={16} className="text-[#5C5952]" />
          Scan or Upload QR Code (UPI, Web link, or Text):
        </span>
        {payload && (
          <button
            type="button"
            onClick={() => {
              setDecodedSuccess(false);
              onClear();
            }}
            className="text-xs text-[#5C5952] hover:text-[#1C1B18] font-mono flex items-center gap-1"
          >
            <ArrowClockwise size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Camera / Upload buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {!scanning ? (
          <button
            type="button"
            onClick={startCamera}
            disabled={isLoading}
            className="border border-[#1F4D3A] bg-[#FAF8F5] hover:bg-[#EAE5DA] text-[#1F4D3A] px-4 py-3 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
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

        <label className="border border-[#D8D2C5] bg-[#FAF8F5] hover:bg-[#EAE5DA] text-[#1C1B18] px-4 py-3 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer text-center">
          <UploadSimple size={18} className="text-[#5C5952]" />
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
        <div className="border border-[#B04A12] bg-[#FDF2F2] p-3 text-xs text-[#B04A12] rounded-sm mb-4">
          {cameraError}
        </div>
      )}

      {/* Decoded Output */}
      {payload && (
        <div className="border border-[#2F6B4F] bg-[#FAF8F5] p-3.5 rounded-sm">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#2F6B4F] mb-1">
            <Check size={16} />
            DECODED QR PAYLOAD:
          </div>
          <p className="font-mono text-xs text-[#1C1B18] break-all bg-[#F3EFE6] p-2 rounded-sm border border-[#D8D2C5]">
            {payload}
          </p>
          <span className="text-[11px] text-[#5C5952] mt-1.5 block">
            Click &quot;Check for threats&quot; below to analyze this payload against scam signatures and UPI fraud rules.
          </span>
        </div>
      )}

      {/* Sample QR payloads for testing */}
      <div className="mt-4 pt-3 border-t border-[#E3DDCF]">
        <span className="text-xs font-serif font-semibold text-[#1C1B18] block mb-2">
          Test sample QR payload:
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onDecoded("upi://pay?pa=refund-officer@ybl&pn=PhonePe%20Refund%20Desk&am=3500&cu=INR")}
            className="border border-[#D8D2C5] bg-[#F3EFE6] hover:bg-[#EAE5DA] text-[#1C1B18] text-xs px-2.5 py-1 rounded-sm font-sans"
          >
            Fake Refund UPI QR (upi://pay)
          </button>
          <button
            type="button"
            onClick={() => onDecoded("http://sbi-kyc-verification.xyz/qr-login")}
            className="border border-[#D8D2C5] bg-[#F3EFE6] hover:bg-[#EAE5DA] text-[#1C1B18] text-xs px-2.5 py-1 rounded-sm font-sans"
          >
            Phishing Web Link QR
          </button>
        </div>
      </div>
    </div>
  );
};
