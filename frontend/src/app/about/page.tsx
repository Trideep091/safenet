"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Heart, Scales, PhoneCall } from "@phosphor-icons/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageCode } from "@/types";

export default function AboutPage() {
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
          About SafeNet
        </h1>
        <p className="text-sm text-[#5C5952] mb-8 leading-relaxed font-sans">
          A mobile-first incident-response and scam verification platform built for Indian digital citizens.
        </p>

        <div className="space-y-6 text-sm text-[#1C1B18] leading-relaxed">
          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#1F4D3A]" />
              The Mission Behind SafeNet
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              Every day, thousands of Indian citizens receive deceptive text messages, fake bank alerts, and urgent utility disconnection notices designed to cause panic. In the confusion, individuals click malicious links, install predatory loan applications, or authorize UPI collect requests believing they are claiming refunds.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              SafeNet was created as an open public utility. It provides immediate, accessible verification across SMS, WhatsApp, email, links, QR codes, screenshots, and Android APK packages. It translates complex technical forensics into plain, ordered safety steps so users know what to do before they transfer money or share credentials.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <Scales size={20} className="text-[#1F4D3A]" />
              Public Interest Commitment
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              SafeNet is completely free. There are no subscription tiers, no premium features, no corporate advertisements, and no upsells. The project operates strictly in the public interest.
            </p>
            <p className="text-xs text-[#5C5952] leading-relaxed">
              We believe cyber defense should be accessible to everyone, from first-time smartphone users in rural districts to digital-first professionals in metro cities. SafeNet is built with lightweight assets, multilingual Indic script support, and complete offline capability via progressive web app architecture.
            </p>
          </section>

          <section className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
            <h2 className="font-serif font-bold text-base text-[#1C1B18] mb-2 flex items-center gap-2">
              <Heart size={20} className="text-[#1F4D3A]" />
              Official Indian Reporting Infrastructure
            </h2>
            <p className="text-xs text-[#5C5952] leading-relaxed mb-3">
              SafeNet directs citizens to verified institutional channels managed by the Ministry of Home Affairs and the Department of Telecommunications:
            </p>
            <ul className="list-disc pl-5 text-xs text-[#5C5952] space-y-1.5">
              <li>
                <strong>1930 National Cyber Crime Helpline:</strong> Operates 24x7 to intercept fraudulent transfers and initiate immediate bank account freezes.
              </li>
              <li>
                <strong>cybercrime.gov.in:</strong> The official portal for registering FIRs and reporting financial cyber fraud.
              </li>
              <li>
                <strong>Sanchar Saathi (Chakshu):</strong> Enables citizens to report fraudulent phone numbers and spam SMS to initiate telecom disconnection.
              </li>
              <li>
                <strong>CERT-In:</strong> The Indian Computer Emergency Response Team for reporting software vulnerabilities and malware incidents.
              </li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
