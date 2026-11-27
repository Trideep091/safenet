"use client";

import React, { useState } from "react";
import { X, Copy, DownloadSimple, Check } from "@phosphor-icons/react";
import { AnalysisResponse } from "@/types";

interface ComplaintGeneratorProps {
  result: AnalysisResponse;
  onClose: () => void;
}

export const ComplaintGenerator: React.FC<ComplaintGeneratorProps> = ({
  result,
  onClose,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const timestamp = new Date().toISOString();
  const categoryHuman = result.category.replace(/_/g, " ").toUpperCase();

  const complaintText = `OFFICIAL CYBER FRAUD INCIDENT REPORT SUMMARY
Generated via SafeNet Public Cyber Safety Verification Portal (safenet.in)
--------------------------------------------------------------------------------
1. INCIDENT REFERENCE & METADATA
- Report Identifier: ${result.incident_id}
- Date and UTC Timestamp: ${timestamp}
- Assessed Category: ${categoryHuman}
- Evaluated Risk Level: ${result.risk_level.toUpperCase()} (Score: ${result.score}/100)
- User Incident Status: ${result.user_action_state.toUpperCase()}
- Rules Engine Version: ${result.rules_version}

2. IDENTIFIED THREAT INDICATORS & FORENSIC FINDINGS
${result.indicators.map((ind, i) => `${i + 1}. ${ind}`).join("\n")}

3. RECOMMENDED OFFICIAL REPORTING PORTALS
- National Cyber Crime Reporting Portal: https://cybercrime.gov.in
- National Cyber Crime Helpline: Dial 1930 (Immediate Financial Freeze)
- Telecom Fraud Reporting (Chakshu / Sanchar Saathi): https://sancharsaathi.gov.in
- CERT-In Incident Reporting: incident@cert-in.org.in

4. COMPLAINANT INCIDENT STATEMENT FOR PORTAL
"I am submitting this complaint regarding a suspicious communication or cyber fraud attempt categorized as ${categoryHuman}. 
The communication used threat techniques, deceptive links, or unauthorized impersonation. 
I request authorities to take cognizance under the Information Technology Act and Indian Penal Code, investigate the associated bank accounts/UPI IDs/phone numbers, and take necessary action."

5. PRESERVED EVIDENCE CHECKLIST
[ ] Original SMS, WhatsApp chat, or email exported with visible timestamps
[ ] Screenshots showing sender phone number, email headers, or URL
[ ] Transaction IDs (UTR/RRN), beneficiary account numbers, or UPI handles if money was transferred
[ ] Bank formal grievance acknowledgment number
--------------------------------------------------------------------------------
Note: This document provides structured facts to assist in filing an official cyber complaint.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(complaintText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    const blob = new Blob([complaintText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `SafeNet_CyberCrime_Complaint_${result.incident_id.slice(0, 8)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1C1B18]/60 flex items-center justify-center p-4">
      <div className="border border-[#1C1B18] bg-[#FAF8F5] rounded-sm max-w-2xl w-full max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-5 py-3 border-b border-[#D8D2C5] flex items-center justify-between bg-[#F3EFE6]">
          <div>
            <h3 className="font-serif font-bold text-base text-[#1C1B18]">
              Cyber Crime Complaint Summary
            </h3>
            <span className="text-xs font-mono text-[#5C5952]">
              Formatted for cybercrime.gov.in and police reporting
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-[#EAE5DA] rounded-sm text-[#1C1B18]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 overflow-y-auto grow">
          <p className="text-xs text-[#5C5952] mb-3">
            Copy or download this structured incident summary. You can paste section 4 and the threat findings directly into the description field when filing a complaint on the National Cyber Crime Reporting Portal.
          </p>
          <pre className="border border-[#D8D2C5] bg-[#F3EFE6] p-4 text-[11px] font-mono text-[#1C1B18] whitespace-pre-wrap rounded-sm leading-relaxed overflow-x-auto">
            {complaintText}
          </pre>
        </div>

        {/* Modal Actions */}
        <div className="px-5 py-3 border-t border-[#D8D2C5] bg-[#F3EFE6] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="border border-[#1F4D3A] text-[#1F4D3A] hover:bg-[#EAE5DA] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied to clipboard" : "Copy text"}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="bg-[#1F4D3A] hover:bg-[#16392B] text-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <DownloadSimple size={16} />
            Download .txt file
          </button>
        </div>
      </div>
    </div>
  );
};
