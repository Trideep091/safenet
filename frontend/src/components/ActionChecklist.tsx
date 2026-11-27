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
import { ActionItem, UserActionState } from "@/types";

interface ActionChecklistProps {
  incidentId: string;
  initialState: UserActionState;
  actions: ActionItem[];
  emergencyNumbers: string[];
  officialPortals: string[];
  shareText?: string;
  category: string;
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
  onStateChange,
  onOpenComplaint,
  onOpenShare,
}) => {
  const [currentState, setCurrentState] = useState<UserActionState>(initialState);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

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
    <div className="border border-[#D8D2C5] bg-[#FAF8F5] rounded-sm p-6 mb-8">
      {/* User Intervention State Switch */}
      <div className="mb-6">
        <label className="font-serif font-semibold text-sm text-[#1C1B18] block mb-2">
          What is your situation right now?
        </label>
        <p className="text-xs text-[#5C5952] mb-3">
          Select your status to get exact, tailored recovery and reporting instructions:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleStateClick("not_acted")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "not_acted"
                ? "bg-[#1F4D3A] text-[#FAF8F5] border-[#1F4D3A] font-semibold"
                : "bg-[#F3EFE6] text-[#1C1B18] border-[#D8D2C5] hover:bg-[#EAE5DA]"
            }`}
          >
            1. I have not acted
          </button>
          <button
            type="button"
            onClick={() => handleStateClick("clicked")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "clicked"
                ? "bg-[#B04A12] text-[#FAF8F5] border-[#B04A12] font-semibold"
                : "bg-[#F3EFE6] text-[#1C1B18] border-[#D8D2C5] hover:bg-[#EAE5DA]"
            }`}
          >
            2. I clicked or entered details
          </button>
          <button
            type="button"
            onClick={() => handleStateClick("paid")}
            className={`border px-3 py-2 text-xs font-sans rounded-sm text-left transition-colors duration-150 ${
              currentState === "paid"
                ? "bg-[#8E1B1B] text-[#FAF8F5] border-[#8E1B1B] font-semibold"
                : "bg-[#F3EFE6] text-[#1C1B18] border-[#D8D2C5] hover:bg-[#EAE5DA]"
            }`}
          >
            3. I transferred money
          </button>
        </div>
      </div>

      {/* Prominent Emergency Escalation Banner when Paid */}
      {currentState === "paid" && (
        <div className="border border-[#8E1B1B] bg-[#FDF2F2] p-4 rounded-sm mb-6">
          <div className="flex items-start gap-3">
            <ShieldWarning size={24} className="text-[#8E1B1B] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif font-bold text-sm text-[#8E1B1B]">
                Immediate Financial Escalation Required (Golden Hour)
              </h4>
              <p className="text-xs text-[#1C1B18] mt-1 leading-relaxed">
                The first 2 to 3 hours after a fraudulent transfer are critical. Calling the National Cyber Crime Helpline immediately enables authorities to freeze transaction corridors before scammers withdraw the funds.
              </p>
              <div className="mt-3 flex items-center gap-3 flex-wrap">
                <a
                  href="tel:1930"
                  className="bg-[#8E1B1B] hover:bg-[#721515] text-[#FAF8F5] font-mono text-xs px-3 py-1.5 rounded-sm font-bold flex items-center gap-1.5 transition-colors"
                >
                  <PhoneCall size={14} />
                  Call 1930 Helpline Now
                </a>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#8E1B1B] text-[#8E1B1B] hover:bg-[#FBE8E8] text-xs px-3 py-1.5 rounded-sm font-semibold flex items-center gap-1 transition-colors"
                >
                  File Complaint on cybercrime.gov.in
                  <ArrowSquareOut size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Steps Checklist */}
      <div className="mb-6">
        <h4 className="font-serif font-semibold text-sm text-[#1C1B18] mb-3 flex items-center gap-1.5">
          <ListNumbers size={18} className="text-[#5C5952]" />
          Recommended Next Steps ({actions.length} instructions)
        </h4>

        <div className="space-y-2.5">
          {actions.map((act, index) => {
            const isDone = !!completedSteps[act.id];

            return (
              <div
                key={act.id}
                onClick={() => toggleStep(act.id)}
                className={`border rounded-sm p-3.5 transition-colors cursor-pointer select-none ${
                  act.emergency
                    ? "border-[#B04A12] bg-[#FAF8F5]"
                    : "border-[#E3DDCF] bg-[#FAF8F5]"
                } ${isDone ? "opacity-60 bg-[#F3EFE6]" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    {isDone ? (
                      <CheckCircle size={20} className="text-[#2F6B4F]" weight="fill" />
                    ) : (
                      <div className="w-5 h-5 rounded-sm border border-[#5C5952] text-[#5C5952] font-mono text-[11px] font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  <div className="grow">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-serif font-bold text-[#1C1B18] ${
                          isDone ? "line-through text-[#5C5952]" : ""
                        }`}
                      >
                        {act.title}
                      </span>
                      {act.emergency && (
                        <span className="text-[10px] font-mono uppercase bg-[#8E1B1B] text-[#FAF8F5] px-1.5 py-0.2 rounded-sm shrink-0">
                          Priority Action
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs text-[#5C5952] mt-1 leading-relaxed ${
                        isDone ? "line-through text-[#8C877D]" : ""
                      }`}
                    >
                      {act.description}
                    </p>
                    {act.link && !isDone && (
                      <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={act.link}
                          target={act.link.startsWith("http") ? "_blank" : undefined}
                          rel={act.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4D3A] hover:underline"
                        >
                          Open resource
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
      <div className="pt-4 border-t border-[#D8D2C5] flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenComplaint}
          className="w-full sm:w-auto border border-[#1F4D3A] text-[#1F4D3A] hover:bg-[#EAE5DA] text-xs font-semibold px-4 py-2 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <FileText size={16} />
          Generate Cyber Crime Complaint Text
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          className="w-full sm:w-auto bg-[#1F4D3A] hover:bg-[#16392B] text-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <WhatsappLogo size={16} />
          Warn Family & Friends on WhatsApp
        </button>
      </div>
    </div>
  );
};
