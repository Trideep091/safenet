import React from "react";
import Link from "next/link";
import { ArrowSquareOut, ShieldCheck } from "@phosphor-icons/react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] mt-16 text-[#5C5952] dark:text-[#9E988D] text-sm transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand & Purpose */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-sm bg-[#1F4D3A] text-[#FAF8F5] flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <span className="font-serif font-bold text-base text-[#1C1B18] dark:text-[#EDE8DF]">
                SafeNet
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#9E988D] mb-3">
              A free, public-interest cyber safety tool for Indian digital users.
              No fees, no accounts required, no tracking.
            </p>
            <p className="text-[11px] font-mono text-[#8C877D] dark:text-[#7A756B]">
              PRIVACY PROMISE: Raw message texts and personal data are never stored on our servers.
            </p>
          </div>

          {/* Official Emergency Portals */}
          <div>
            <h4 className="font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] text-sm mb-3">
              Official Indian Helplines
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="tel:1930"
                  className="font-mono font-bold text-[#1F4D3A] dark:text-[#4ADE80] hover:underline flex items-center gap-1"
                >
                  Dial 1930 (Helpline)
                  <ArrowSquareOut size={12} />
                </a>
                <span className="text-[11px] text-[#8C877D] dark:text-[#7A756B] block">
                  National Cyber Crime Reporting Portal
                </span>
              </li>
              <li>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1F4D3A] dark:text-[#4ADE80] hover:underline flex items-center gap-1"
                >
                  cybercrime.gov.in
                  <ArrowSquareOut size={12} />
                </a>
              </li>
              <li>
                <a
                  href="https://sancharsaathi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1F4D3A] dark:text-[#4ADE80] hover:underline flex items-center gap-1"
                >
                  sancharsaathi.gov.in (Chakshu)
                  <ArrowSquareOut size={12} />
                </a>
              </li>
              <li>
                <a
                  href="mailto:incident@cert-in.org.in"
                  className="text-[#1F4D3A] dark:text-[#4ADE80] hover:underline flex items-center gap-1"
                >
                  incident@cert-in.org.in
                  <ArrowSquareOut size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Verification Capabilities */}
          <div>
            <h4 className="font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] text-sm mb-3">
              Supported Check Types
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5C5952] dark:text-[#9E988D]">
              <li>SMS and WhatsApp scams</li>
              <li>Email header and link mismatch checks</li>
              <li>Suspicious URL and domain lookalikes</li>
              <li>UPI QR and deep link inspection</li>
              <li>Screenshot OCR with in-browser engine</li>
              <li>Android APK static permission analysis</li>
            </ul>
          </div>

          {/* Institutional Governance */}
          <div>
            <h4 className="font-serif font-semibold text-[#1C1B18] dark:text-[#EDE8DF] text-sm mb-3">
              Transparency & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/stats" className="hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors">
                  Aggregate Threat Statistics
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors">
                  About the Project
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors">
                  Privacy Policy and Salted Hashes
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors">
                  Terms of Public Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#E3DDCF] dark:border-[#2E2B26] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C877D] dark:text-[#7A756B]">
          <p>
            SafeNet is provided as a public service. If you have suffered financial loss, contact your bank and dial 1930 immediately.
          </p>
          <p className="mt-2 sm:mt-0 font-mono">
            Rules version: v1.0.0
          </p>
        </div>
      </div>
    </footer>
  );
};
