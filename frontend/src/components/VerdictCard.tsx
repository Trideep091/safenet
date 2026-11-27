"use client";

import React from "react";
import {
  Icon,
  ShieldCheck,
  WarningCircle,
  WarningDiamond,
  WarningOctagon,
  Info,
  CheckCircle,
} from "@phosphor-icons/react";
import { AnalysisResponse, RiskLevel, LanguageCode } from "@/types";
import { translations } from "@/lib/i18n";

interface VerdictCardProps {
  result: AnalysisResponse;
  lang?: LanguageCode;
}

interface RiskMeta {
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  IconComponent: Icon;
}

const RISK_CONFIG: Record<RiskLevel, RiskMeta> = {
  low: {
    borderColor: "#2F6B4F",
    badgeBg: "#2F6B4F",
    badgeText: "#FAF8F5",
    IconComponent: ShieldCheck,
  },
  medium: {
    borderColor: "#9A6A0B",
    badgeBg: "#9A6A0B",
    badgeText: "#FAF8F5",
    IconComponent: WarningCircle,
  },
  high: {
    borderColor: "#B04A12",
    badgeBg: "#B04A12",
    badgeText: "#FAF8F5",
    IconComponent: WarningDiamond,
  },
  critical: {
    borderColor: "#8E1B1B",
    badgeBg: "#8E1B1B",
    badgeText: "#FAF8F5",
    IconComponent: WarningOctagon,
  },
};

export const VerdictCard: React.FC<VerdictCardProps> = ({ result, lang = "en" }) => {
  const meta = RISK_CONFIG[result.risk_level] || RISK_CONFIG.medium;
  const Icon = meta.IconComponent;
  const categoryHuman = result.category.replace(/_/g, " ").toUpperCase();
  const t = translations[lang] || translations.en;

  const riskLabel =
    result.risk_level === "low"
      ? t.riskLow
      : result.risk_level === "medium"
      ? t.riskMedium
      : result.risk_level === "high"
      ? t.riskHigh
      : t.riskCritical;

  return (
    <div
      className="border rounded-sm p-6 mb-6 bg-[#FAF8F5] dark:bg-[#201E1B]"
      style={{
        borderColor: meta.borderColor,
        borderWidth: "1px",
      }}
    >
      {/* Top Threat Badge and Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D8D2C5] dark:border-[#36332E]">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
            style={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
          >
            <Icon size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded-sm"
                style={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
              >
                {result.risk_level}
              </span>
              <span className="text-xs font-mono font-semibold text-[#5C5952] dark:text-[#9E988D] border border-[#D8D2C5] dark:border-[#36332E] px-2 py-0.5 rounded-sm bg-[#F3EFE6] dark:bg-[#2C2925]">
                CATEGORY: {categoryHuman}
              </span>
            </div>
            <h2 className="font-serif font-bold text-lg text-[#1C1B18] dark:text-[#EDE8DF] mt-1">
              {riskLabel}
            </h2>
          </div>
        </div>

        {/* Score indicator */}
        <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#2C2925] px-4 py-2 rounded-sm text-center min-w-[120px]">
          <span className="text-[11px] font-mono text-[#5C5952] dark:text-[#9E988D] uppercase block">
            {t.scoreLabel}
          </span>
          <span className="font-mono text-2xl font-bold text-[#1C1B18] dark:text-[#EDE8DF]">
            {result.score}
            <span className="text-xs text-[#5C5952] dark:text-[#9E988D] font-normal"> / 100</span>
          </span>
        </div>
      </div>

      {/* Reason Codes Breakdown */}
      <div className="mt-5">
        <h3 className="font-serif font-semibold text-sm text-[#1C1B18] dark:text-[#EDE8DF] mb-3 flex items-center gap-1.5">
          <Info size={16} className="text-[#5C5952] dark:text-[#9E988D]" />
          {t.reasonCodesTitle}
        </h3>

        {result.indicators && result.indicators.length > 0 ? (
          <ul className="space-y-2">
            {result.indicators.map((ind, idx) => {
              const colonIndex = ind.indexOf(":");
              const title = colonIndex !== -1 ? ind.substring(0, colonIndex).replace(/_/g, " ") : "Threat Indicator";
              const detail = colonIndex !== -1 ? ind.substring(colonIndex + 1).trim() : ind;

              return (
                <li
                  key={idx}
                  className="border border-[#E3DDCF] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-3 rounded-sm flex items-start gap-2.5"
                >
                  <WarningCircle size={18} className="text-[#B04A12] dark:text-[#FB923C] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-[#1C1B18] dark:text-[#EDE8DF] block">
                      {title}
                    </span>
                    <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-0.5 leading-relaxed">
                      {detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-3 rounded-sm flex items-center gap-2 text-xs text-[#2F6B4F] dark:text-[#4ADE80]">
            <CheckCircle size={16} />
            <span>No specific malicious patterns or scam signatures were matched in this check.</span>
          </div>
        )}
      </div>

      {/* APK Specific Findings if present */}
      {result.apk_indicators && (
        <div className="mt-5 pt-4 border-t border-[#D8D2C5] dark:border-[#36332E]">
          <h4 className="font-serif font-semibold text-sm text-[#1C1B18] dark:text-[#EDE8DF] mb-2">
            Dangerous Permissions Found in Android Package
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {result.apk_indicators.permissions.map((p, idx) => (
              <div key={idx} className="border border-[#E3DDCF] dark:border-[#36332E] p-2.5 bg-[#FAF8F5] dark:bg-[#201E1B] rounded-sm">
                <span className="font-mono text-[11px] font-bold text-[#8E1B1B] dark:text-[#F87171] block">
                  {p.permission}
                </span>
                <span className="font-sans font-medium text-[#1C1B18] dark:text-[#EDE8DF] block mt-0.5">
                  {p.name}
                </span>
                <p className="text-[11px] text-[#5C5952] dark:text-[#9E988D] mt-1">
                  {p.abuse_scenario}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-5 pt-3 border-t border-[#E3DDCF] dark:border-[#36332E] text-[11px] text-[#8C877D] dark:text-[#7A756B] font-sans">
        {t.disclaimerText}
      </div>
    </div>
  );
};
