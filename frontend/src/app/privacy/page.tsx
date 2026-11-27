"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, LockKey, EyeSlash, Database } from "@phosphor-icons/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageCode } from "@/types";

export default function PrivacyPage() {
  const [lang, setLang] = useState<LanguageCode>("en");

  return (
    <>
      <Header currentLang={lang} onLanguageChange={setLang} />

      <main className="max-w-3xl mx-auto px-4 py-8 grow">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5C5952] hover:text-[#1C1B18] mb-4"
        >
          <ArrowLeft size={14} />
          Back to verification tool
        </Link>

        <h1 className="font-serif text-3xl font-bold text-[#1C1B18] tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#5C5952] mb-8 leading-relaxed font-sans">
          How SafeNet protects your personal communications and strictly limits data retention.
        </p>

        <div className="space-y-6 text-sm text-[#1C1B18] leading-relaxed">
          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <EyeSlash size={20} className="text-[#1F4D3A]" />
              Zero Raw Text Storage Mandate
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              We enforce an absolute privacy guarantee: SafeNet does not store, log, or persist raw message bodies, email text, phone numbers, or sender email addresses on our database or disks.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              When you paste an SMS, an email, or a link, the text is evaluated in temporary memory by our deterministic rule engine. Once the analysis score and threat category are determined, the raw text is discarded from server memory.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <LockKey size={20} className="text-[#1F4D3A]" />
              Salted HMAC Domain Hashes
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              To track emerging scam campaigns without storing visited URLs, SafeNet calculates a cryptographically salted HMAC-SHA256 hash of extracted domains.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              Standard MD5 or SHA256 hashes of short domains can be reversed using precomputed rainbow tables. By combining the domain with a private, server-side cryptographic secret, the resulting hash is mathematically non-invertible while still allowing SafeNet to aggregate repeat threats.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <Database size={20} className="text-[#1F4D3A]" />
              Retained Telemetry Fields
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              The only fields recorded in our aggregate incident database are non-identifying technical metadata:
            </p>
            <ul className="list-disc pl-5 text-xs text-[#5C5952] space-y-1">
              <li>Assessed category (e.g. FAKE_KYC, ELECTRICITY_BILL)</li>
              <li>Evaluated risk level (Low, Medium, High, Critical)</li>
              <li>Calculated numerical threat score (0 to 100)</li>
              <li>Triggered reason codes (e.g. FREEMAIL_IMPERSONATION, IP_HOST)</li>
              <li>Detected script or language code (en, hi, bn, mr, kn)</li>
              <li>Active rules version (e.g. v1.0.0)</li>
              <li>Salted HMAC domain hash (when links are present)</li>
              <li>UTC timestamp of the check</li>
            </ul>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2">
              No Third-Party Analytics or Advertising
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              SafeNet does not run Google Analytics, Meta Pixel, advertising scripts, or marketing trackers. We do not sell or monetize user data. SafeNet exists purely to defend Indian digital citizens against online fraud.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
