"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  ArrowSquareOut,
  FileText,
  WhatsappLogo,
  ShieldWarning,
  ListNumbers,
  CheckCircle,
} from "@phosphor-icons/react";
import { ActionItem, UserActionState, LanguageCode } from "@/types";
import { translations, ACTION_TRANSLATIONS } from "@/lib/i18n";

interface ActionChecklistProps {
  incidentId: string;
  initialState: UserActionState;
  actions: ActionItem[];
  emergencyNumbers: string[];
  officialPortals: string[];
  shareText?: string;
  category: string;
  lang?: LanguageCode;
  onStateChange: (newState: UserActionState) => Promise<void>;
  onOpenComplaint: () => void;
  onOpenShare: () => void;
}

export const ActionChecklist: React.FC<ActionChecklistProps> = ({
  incidentId,
  initialState,
  actions,
  emergencyNumbers,
  officialPortals,
  shareText,
  category,
  lang = "en",
  onStateChange,
  onOpenComplaint,
  onOpenShare,
}) => {
  const [currentState, setCurrentState] = useState<UserActionState>(initialState);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const t = translations[lang] || translations.en;
  const langActions = ACTION_TRANSLATIONS[lang] || ACTION_TRANSLATIONS.en;

  const handleStateClick = async (state: UserActionState) => {
    if (state === currentState || isUpdating) return;
    setIsUpdating(true);
    setCurrentState(state);
    try {
      await onStateChange(state);
    } finally {
      setIsUpdating(false);
    }
  };

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  return (
    <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] rounded-sm p-6 mb-8">
      {/* User Intervention State Switch */}
      <div className="mb-6">
        <label className="font-serif font-semibold text-sm text-[#1C1B18] dark:text-[#EDE8DF] block mb-2">
          {t.situationTitle}
        </label>
        <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mb-3">
          {t.situationSubtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleStateClick("not_acted")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "not_acted"
                ? "bg-[#1F4D3A] text-[#FAF8F5] border-[#1F4D3A] dark:bg-[#2B6A50] dark:border-[#2B6A50] font-semibold"
                : "bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] border-[#D8D2C5] dark:border-[#36332E] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F]"
            }`}
          >
            {t.stateNotActed}
          </button>
          <button
            type="button"
            onClick={() => handleStateClick("clicked")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "clicked"
                ? "bg-[#B04A12] text-[#FAF8F5] border-[#B04A12] font-semibold"
                : "bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] border-[#D8D2C5] dark:border-[#36332E] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F]"
            }`}
          >
            {t.stateClicked}
          </button>
          <button
            type="button"
            onClick={() => handleStateClick("paid")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "paid"
                ? "bg-[#8E1B1B] text-[#FAF8F5] border-[#8E1B1B] font-semibold"
                : "bg-[#F3EFE6] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] border-[#D8D2C5] dark:border-[#36332E] hover:bg-[#EAE5DA] dark:hover:bg-[#38342F]"
            }`}
          >
            {t.statePaid}
          </button>
        </div>
      </div>

      {/* Prominent Emergency Escalation Banner when Paid */}
      {currentState === "paid" && (
        <div className="border border-[#8E1B1B] bg-[#FDF2F2] dark:bg-[#351616] p-4 rounded-sm mb-6">
          <div className="flex items-start gap-3">
            <ShieldWarning size={24} className="text-[#8E1B1B] dark:text-[#F87171] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif font-bold text-sm text-[#8E1B1B] dark:text-[#F87171]">
                {t.goldenHourTitle}
              </h4>
              <p className="text-xs text-[#1C1B18] dark:text-[#EDE8DF] mt-1 leading-relaxed">
                {t.goldenHourDesc}
              </p>
              <div className="mt-3 flex items-center gap-3 flex-wrap">
                <a
                  href="tel:1930"
                  className="bg-[#8E1B1B] hover:bg-[#721515] text-[#FAF8F5] font-mono text-xs px-3 py-1.5 rounded-sm font-bold flex items-center gap-1.5 transition-colors"
                >
                  <PhoneCall size={14} />
                  {t.callHelplineNow}
                </a>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#8E1B1B] text-[#8E1B1B] dark:text-[#F87171] dark:border-[#F87171] hover:bg-[#FBE8E8] dark:hover:bg-[#461D1D] text-xs px-3 py-1.5 rounded-sm font-semibold flex items-center gap-1 transition-colors"
                >
                  {t.filePortalComplaint}
                  <ArrowSquareOut size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Steps Checklist */}
      <div className="mb-6">
        <h4 className="font-serif font-semibold text-sm text-[#1C1B18] dark:text-[#EDE8DF] mb-3 flex items-center gap-1.5">
          <ListNumbers size={18} className="text-[#5C5952] dark:text-[#9E988D]" />
          {t.recommendedStepsHeader} ({actions.length} {t.instructionsCount})
        </h4>

        <div className="space-y-2.5">
          {actions.map((act, index) => {
            const isDone = !!completedSteps[act.id];
            const trans = langActions[act.id];
            const stepTitle = trans?.title || act.title;
            const stepDesc = trans?.description || act.description;

            return (
              <div
                key={act.id}
                onClick={() => toggleStep(act.id)}
                className={`border rounded-sm p-3.5 transition-colors cursor-pointer select-none ${
                  act.emergency
                    ? "border-[#B04A12] bg-[#FAF8F5] dark:bg-[#201E1B]"
                    : "border-[#E3DDCF] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B]"
                } ${isDone ? "opacity-60 bg-[#F3EFE6] dark:bg-[#2C2925]" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    {isDone ? (
                      <CheckCircle size={20} className="text-[#2F6B4F] dark:text-[#4ADE80]" weight="fill" />
                    ) : (
                      <div className="w-5 h-5 rounded-sm border border-[#5C5952] dark:border-[#9E988D] text-[#5C5952] dark:text-[#9E988D] font-mono text-[11px] font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  <div className="grow">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-serif font-bold text-[#1C1B18] dark:text-[#EDE8DF] ${
                          isDone ? "line-through text-[#5C5952] dark:text-[#7A756B]" : ""
                        }`}
                      >
                        {stepTitle}
                      </span>
                      {act.emergency && (
                        <span className="text-[10px] font-mono uppercase bg-[#8E1B1B] text-[#FAF8F5] px-1.5 py-0.2 rounded-sm shrink-0">
                          {t.priorityAction}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs text-[#5C5952] dark:text-[#9E988D] mt-1 leading-relaxed ${
                        isDone ? "line-through text-[#8C877D] dark:text-[#646057]" : ""
                      }`}
                    >
                      {stepDesc}
                    </p>
                    {act.link && !isDone && (
                      <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={act.link}
                          target={act.link.startsWith("http") ? "_blank" : undefined}
                          rel={act.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4D3A] dark:text-[#4ADE80] hover:underline"
                        >
                          {t.openResource}
                          <ArrowSquareOut size={12} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Incident Tool Actions: Complaint Summary & WhatsApp Share */}
      <div className="pt-4 border-t border-[#D8D2C5] dark:border-[#36332E] flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenComplaint}
          className="w-full sm:w-auto border border-[#1F4D3A] dark:border-[#4ADE80] text-[#1F4D3A] dark:text-[#4ADE80] hover:bg-[#EAE5DA] dark:hover:bg-[#2C2925] text-xs font-semibold px-4 py-2 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <FileText size={16} />
          {t.generateComplaintBtn}
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          className="w-full sm:w-auto bg-[#1F4D3A] hover:bg-[#16392B] dark:bg-[#2B6A50] dark:hover:bg-[#388466] text-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <WhatsappLogo size={16} />
          {t.warnFamilyBtn}
        </button>
      </div>
    </div>
  );
};
