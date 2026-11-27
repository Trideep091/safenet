"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, PhoneCall, ChartLineUp, Info, Globe } from "@phosphor-icons/react";
import { LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  currentLang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLang, onLanguageChange }) => {
  const t = translations[currentLang];

  const languages: Array<{ code: LanguageCode; label: string }> = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
    { code: "bn", label: "বাংলা" },
    { code: "mr", label: "मराठी" },
    { code: "kn", label: "ಕನ್ನಡ" },
  ];

  return (
    <header className="border-b border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] transition-colors duration-150">
      {/* Emergency Helpline Banner */}
      <div className="bg-[#1F4D3A] text-[#FAF8F5] px-4 py-2 text-xs font-mono flex items-center justify-between border-b border-[#16392B]">
        <div className="flex items-center gap-2">
          <PhoneCall size={16} />
          <span className="font-semibold">{t.emergencyHelpline}</span>
          <span className="hidden sm:inline text-[#C0D9CE]">
            (24x7 Citizen Cyber Incident Assistance)
          </span>
        </div>
        <a
          href="tel:1930"
          className="bg-[#2B6A50] hover:bg-[#388466] text-[#FAF8F5] px-2.5 py-0.5 rounded-sm font-semibold transition-colors duration-150"
        >
          {t.helplineCallNow}
        </a>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-[#1C1B18] dark:text-[#EDE8DF]">
          <div className="w-8 h-8 rounded-sm bg-[#1F4D3A] text-[#FAF8F5] flex items-center justify-center">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight block leading-tight">
              {t.siteTitle}
            </span>
            <span className="text-[11px] font-mono text-[#5C5952] dark:text-[#9E988D] block leading-tight">
              PUBLIC CYBER SAFETY ENGINE
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-5 text-sm font-sans font-medium text-[#5C5952] dark:text-[#9E988D]">
            <Link
              href="/"
              className="hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors duration-150"
            >
              {t.navCheck}
            </Link>
            <Link
              href="/stats"
              className="flex items-center gap-1.5 hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors duration-150"
            >
              <ChartLineUp size={16} />
              {t.navStats}
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-1.5 hover:text-[#1C1B18] dark:hover:text-[#EDE8DF] transition-colors duration-150"
            >
              <Info size={16} />
              {t.navAbout}
            </Link>
          </nav>

          {/* Theme Toggle (Dark / Light) */}
          <ThemeToggle />

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 border border-[#D8D2C5] dark:border-[#36332E] rounded-sm px-2 py-1 bg-[#F3EFE6] dark:bg-[#181715]">
            <Globe size={14} className="text-[#5C5952] dark:text-[#9E988D]" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select interface language"
              className="bg-transparent text-xs font-sans font-medium text-[#1C1B18] dark:text-[#EDE8DF] focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="dark:bg-[#181715] dark:text-[#EDE8DF]">
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
