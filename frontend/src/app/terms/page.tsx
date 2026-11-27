"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Scales, WarningCircle, ShieldCheck } from "@phosphor-icons/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageCode } from "@/types";

export default function TermsPage() {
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
          Terms of Public Service
        </h1>
        <p className="text-sm text-[#5C5952] mb-8 leading-relaxed font-sans">
          Terms and conditions governing the use of SafeNet.
        </p>

        <div className="space-y-6 text-sm text-[#1C1B18] leading-relaxed">
          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <Scales size={20} className="text-[#1F4D3A]" />
              Nature of Service
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              SafeNet is provided free of charge as a public-interest digital safety scanner. It evaluates communication strings, URLs, QR payloads, and software packages against heuristic threat signatures and official Indian incident response standards.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              SafeNet is an independent software tool. It is not an official investigative police agency or a financial institution, and it does not have the legal authority to seize funds or freeze accounts independently.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <WarningCircle size={20} className="text-[#B04A12]" />
              No Warranty & Limitation of Liability
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              While our threat database and lexical heuristics are continuously maintained, no automated scanner can guarantee 100 percent detection of all novel or evolving social engineering attacks.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              A result of &quot;Low Risk&quot; signifies only that no recognized malicious indicators were present in the provided input. Users must exercise independent caution before authorizing financial transfers or sharing personal credentials. Under no circumstances shall SafeNet contributors or maintainers be liable for any direct or indirect financial loss resulting from reliance on the software.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#1F4D3A]" />
              Emergency Protocol in Case of Financial Loss
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              If you have transferred funds or shared banking passwords with an unauthorized party, you must immediately dial the National Cyber Crime Helpline at 1930 and contact your bank to report the transaction. Delaying reporting can prevent law enforcement from freezing the recipient accounts.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
