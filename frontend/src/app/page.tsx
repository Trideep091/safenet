"use client";

import React, { useState } from "react";
import {
  Icon,
  ChatCircleDots,
  EnvelopeSimple,
  LinkSimple,
  QrCode,
  ImageSquare,
  Package,
  ShieldCheck,
  Spinner,
} from "@phosphor-icons/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VerdictCard } from "@/components/VerdictCard";
import { ActionChecklist } from "@/components/ActionChecklist";
import { ComplaintGenerator } from "@/components/ComplaintGenerator";
import { WhatsAppShareModal } from "@/components/WhatsAppShareModal";
import { MessageTab } from "@/components/tabs/MessageTab";
import { EmailTab } from "@/components/tabs/EmailTab";
import { LinkTab } from "@/components/tabs/LinkTab";
import { QrTab } from "@/components/tabs/QrTab";
import { ScreenshotTab } from "@/components/tabs/ScreenshotTab";
import { ApkTab } from "@/components/tabs/ApkTab";
import {
  InputChannel,
  LanguageCode,
  AnalysisResponse,
  UserActionState,
  SampleItem,
} from "@/types";
import { translations } from "@/lib/i18n";

export default function HomePage() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const [activeTab, setActiveTab] = useState<InputChannel>("text");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Input states
  const [textContent, setTextContent] = useState<string>("");
  const [urlContent, setUrlContent] = useState<string>("");
  const [qrContent, setQrContent] = useState<string>("");
  const [ocrContent, setOcrContent] = useState<string>("");

  // Email specific states
  const [emailSubject, setEmailSubject] = useState<string>("");
  const [emailFrom, setEmailFrom] = useState<string>("");
  const [emailReplyTo, setEmailReplyTo] = useState<string>("");
  const [emailBody, setEmailBody] = useState<string>("");

  // Analysis result
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);

  // Modals
  const [showComplaintModal, setShowComplaintModal] = useState<boolean>(false);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);

  const t = translations[lang];

  const handleSelectSample = (sample: SampleItem) => {
    setActiveTab(sample.channel);
    setApiError(null);
    if (sample.channel === "text") {
      setTextContent(sample.content);
    } else if (sample.channel === "email") {
      setEmailBody(sample.content);
      if (sample.emailMetadata) {
        setEmailSubject(sample.emailMetadata.subject);
        setEmailFrom(sample.emailMetadata.from);
        setEmailReplyTo(sample.emailMetadata.replyTo || "");
      }
    }
  };

  const handleClear = () => {
    setTextContent("");
    setUrlContent("");
    setQrContent("");
    setOcrContent("");
    setEmailSubject("");
    setEmailFrom("");
    setEmailReplyTo("");
    setEmailBody("");
    setAnalysisResult(null);
    setApiError(null);
  };

  const runAnalysis = async () => {
    setApiError(null);
    let payloadContent = "";
    let inputType: "text" | "email" | "url" | "qr" = "text";
    let emailMetadata: Record<string, any> | undefined = undefined;

    if (activeTab === "text") {
      payloadContent = textContent.trim();
      inputType = "text";
    } else if (activeTab === "email") {
      payloadContent = emailBody.trim();
      inputType = "email";
      emailMetadata = {
        subject: emailSubject.trim(),
        from: emailFrom.trim(),
        reply_to: emailReplyTo.trim(),
      };
    } else if (activeTab === "url") {
      payloadContent = urlContent.trim();
      inputType = "url";
    } else if (activeTab === "qr") {
      payloadContent = qrContent.trim();
      inputType = "qr";
    } else if (activeTab === "screenshot") {
      payloadContent = ocrContent.trim();
      inputType = "text";
    }

    if (!payloadContent && activeTab !== "apk") {
      setApiError("Please provide content to check before submitting.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: payloadContent,
          input_type: inputType,
          language: lang,
          user_action_state: "not_acted",
          email_metadata: emailMetadata,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || "Failed to analyze payload.");
      }

      const data: AnalysisResponse = await res.json();
      setAnalysisResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadEml = async (file: File) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("user_action_state", "not_acted");

      const res = await fetch("/api/analyze/email-file", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Failed to process .eml file.");
      }

      const data: AnalysisResponse = await res.json();
      setAnalysisResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadApk = async (file: File) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("user_action_state", "not_acted");

      const res = await fetch("/api/analyze/apk", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Failed to analyze APK package.");
      }

      const data: AnalysisResponse = await res.json();
      setAnalysisResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadBackendOcr = async (file: File) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("user_action_state", "not_acted");

      const res = await fetch("/api/analyze/ocr", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Server-side OCR is not available.");
      }

      const data: AnalysisResponse = await res.json();
      setAnalysisResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStateChange = async (newState: UserActionState) => {
    if (!analysisResult) return;
    try {
      const res = await fetch(`/api/incidents/${analysisResult.incident_id}/action-state`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_action_state: newState }),
      });
      if (res.ok) {
        const updated = await res.json();
        setAnalysisResult((prev) =>
          prev
            ? {
                ...prev,
                user_action_state: newState,
                actions: updated.actions,
              }
            : null
        );
      }
    } catch {
      // Keep UI responsive
    }
  };

  const tabs: Array<{ id: InputChannel; label: string; Icon: Icon }> = [
    { id: "text", label: t.tabMessage, Icon: ChatCircleDots },
    { id: "email", label: t.tabEmail, Icon: EnvelopeSimple },
    { id: "url", label: t.tabLink, Icon: LinkSimple },
    { id: "qr", label: t.tabQr, Icon: QrCode },
    { id: "screenshot", label: t.tabScreenshot, Icon: ImageSquare },
    { id: "apk", label: t.tabApk, Icon: Package },
  ];

  return (
    <>
      <Header currentLang={lang} onLanguageChange={setLang} />

      <main className="max-w-4xl mx-auto px-4 py-8 grow">
        {/* Editorial Subtitle */}
        <div className="mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B18] dark:text-[#EDE8DF] tracking-tight">
            Check suspicious communications before taking action
          </h1>
          <p className="text-sm text-[#5C5952] dark:text-[#9E988D] mt-1.5 leading-relaxed">
            SafeNet combines heuristic threat pattern matching with official Indian incident guidance.
            Free public service with zero pricing, no user tracking, and no saved personal data.
          </p>
        </div>

        {/* The Working Tool Component */}
        <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] rounded-sm p-5 mb-8 transition-colors duration-150">
          {/* Tab Navigation */}
          <div className="flex border-b border-[#D8D2C5] dark:border-[#36332E] gap-1 overflow-x-auto pb-px mb-5">
            {tabs.map((tab) => {
              const TabIcon = tab.Icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setApiError(null);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans rounded-t-sm border border-b-0 transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#FAF8F5] dark:bg-[#201E1B] text-[#1F4D3A] dark:text-[#4ADE80] font-bold border-[#D8D2C5] dark:border-[#36332E] border-b-transparent -mb-px"
                      : "bg-[#F3EFE6] dark:bg-[#181715] text-[#5C5952] dark:text-[#9E988D] border-transparent hover:text-[#1C1B18] dark:hover:text-[#EDE8DF]"
                  }`}
                >
                  <TabIcon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab View */}
          {activeTab === "text" && (
            <MessageTab
              content={textContent}
              onChange={setTextContent}
              onSelectSample={handleSelectSample}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {activeTab === "email" && (
            <EmailTab
              subject={emailSubject}
              onSubjectChange={setEmailSubject}
              fromHeader={emailFrom}
              onFromHeaderChange={setEmailFrom}
              replyTo={emailReplyTo}
              onReplyToChange={setEmailReplyTo}
              body={emailBody}
              onBodyChange={setEmailBody}
              onUploadEml={handleUploadEml}
              onSelectSample={handleSelectSample}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {activeTab === "url" && (
            <LinkTab
              url={urlContent}
              onChange={setUrlContent}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {activeTab === "qr" && (
            <QrTab
              payload={qrContent}
              onDecoded={setQrContent}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {activeTab === "screenshot" && (
            <ScreenshotTab
              extractedText={ocrContent}
              onExtractedText={setOcrContent}
              onUploadBackendOcr={handleUploadBackendOcr}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {activeTab === "apk" && (
            <ApkTab
              onUploadApk={handleUploadApk}
              onClear={handleClear}
              isLoading={isLoading}
            />
          )}

          {apiError && (
            <div className="border border-[#B04A12] bg-[#FDF2F2] dark:bg-[#341810] p-3 text-xs text-[#B04A12] dark:text-[#F87171] rounded-sm mt-4">
              {apiError}
            </div>
          )}

          {/* Submit Action */}
          {activeTab !== "apk" && (
            <div className="mt-5 pt-4 border-t border-[#E3DDCF] dark:border-[#2E2B26] flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#8C877D] dark:text-[#7A756B]">
                ENGINE: Heuristic Baseline Rules (v1.0.0)
              </span>
              <button
                type="button"
                onClick={runAnalysis}
                disabled={isLoading}
                className="bg-[#1F4D3A] hover:bg-[#16392B] dark:bg-[#2B6A50] dark:hover:bg-[#388466] text-[#FAF8F5] text-xs font-semibold px-5 py-2.5 rounded-sm flex items-center gap-2 transition-colors duration-150 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Spinner size={16} className="animate-spin" />
                    {t.analyzingText}
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    {t.analyzeButton}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Live Analysis Verdict & Checklist */}
        {analysisResult && (
          <div>
            <VerdictCard result={analysisResult} />
            <ActionChecklist
              incidentId={analysisResult.incident_id}
              initialState={analysisResult.user_action_state}
              actions={analysisResult.actions}
              emergencyNumbers={analysisResult.emergency_numbers}
              officialPortals={analysisResult.official_portals}
              shareText={analysisResult.share_text}
              category={analysisResult.category}
              onStateChange={handleStateChange}
              onOpenComplaint={() => setShowComplaintModal(true)}
              onOpenShare={() => setShowShareModal(true)}
            />
          </div>
        )}

        {/* Editorial Content Stack */}
        <div className="space-y-10 mt-12 pt-8 border-t border-[#D8D2C5] dark:border-[#36332E]">
          {/* Section 1: How a check works */}
          <section>
            <h2 className="font-serif text-xl font-bold text-[#1C1B18] dark:text-[#EDE8DF] mb-4">
              {t.howItWorksTitle}
            </h2>
            <div className="space-y-3">
              <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm flex items-start gap-3">
                <span className="font-mono text-xs font-bold bg-[#EAE5DA] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] w-6 h-6 rounded-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF]">
                    Pattern & Keyword Analysis
                  </h3>
                  <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-0.5 leading-relaxed">
                    The input is matched against verified Indian scam templates: fake electricity disconnection alerts, fraudulent KYC warnings, fake UPI collect cashback schemes, digital arrest impersonation, courier redelivery fees, and fake job tasks.
                  </p>
                </div>
              </div>

              <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm flex items-start gap-3">
                <span className="font-mono text-xs font-bold bg-[#EAE5DA] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] w-6 h-6 rounded-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF]">
                    Domain & Header Forensics
                  </h3>
                  <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-0.5 leading-relaxed">
                    Extracted links are checked for punycode homographs, deceptive subdomains, URL shorteners, and suspicious TLDs. For emails, SafeNet detects display-name spoofing, sender and reply-to mismatches, freemail bank impersonation, and HTML hyperlink discrepancies.
                  </p>
                </div>
              </div>

              <div className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-4 rounded-sm flex items-start gap-3">
                <span className="font-mono text-xs font-bold bg-[#EAE5DA] dark:bg-[#2C2925] text-[#1C1B18] dark:text-[#EDE8DF] w-6 h-6 rounded-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#1C1B18] dark:text-[#EDE8DF]">
                    Privacy-Preserving Action Mapping
                  </h3>
                  <p className="text-xs text-[#5C5952] dark:text-[#9E988D] mt-0.5 leading-relaxed">
                    SafeNet never stores the raw message text or addresses. The action engine maps identified threat indicators to step-by-step guidance based on whether you haven&apos;t acted, clicked a link, or transferred funds.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: What to do if you already acted */}
          <section>
            <h2 className="font-serif text-xl font-bold text-[#1C1B18] dark:text-[#EDE8DF] mb-4">
              {t.whatToDoIfActedTitle}
            </h2>
            <div className="border border-[#D8D2C5] dark:border-[#36332E] rounded-sm overflow-hidden bg-[#FAF8F5] dark:bg-[#201E1B]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#EAE5DA] dark:bg-[#2C2925] border-b border-[#D8D2C5] dark:border-[#36332E] text-[#1C1B18] dark:text-[#EDE8DF] font-serif font-bold">
                    <th className="p-3 w-1/4">User Status</th>
                    <th className="p-3 w-1/4">Urgency</th>
                    <th className="p-3 w-1/2">Immediate Corrective Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DDCF] dark:divide-[#2E2B26]">
                  <tr>
                    <td className="p-3 font-semibold text-[#1C1B18] dark:text-[#EDE8DF]">
                      I have not acted
                    </td>
                    <td className="p-3 font-mono text-[#2F6B4F] dark:text-[#4ADE80] font-bold">
                      Preventative
                    </td>
                    <td className="p-3 text-[#5C5952] dark:text-[#9E988D] leading-relaxed">
                      Do not click links. Do not call the telephone number sent in the message. Report the sender number on Sanchar Saathi (Chakshu) to help disconnect scam lines.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-[#1C1B18] dark:text-[#EDE8DF]">
                      I clicked or entered details
                    </td>
                    <td className="p-3 font-mono text-[#B04A12] dark:text-[#FB923C] font-bold">
                      High (Urgent)
                    </td>
                    <td className="p-3 text-[#5C5952] dark:text-[#9E988D] leading-relaxed">
                      Immediately change netbanking passwords, reset UPI PIN, and call your bank to freeze netbanking access. If credentials were entered on a fake site, monitor SMS alerts for unauthorized OTP requests.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-[#1C1B18] dark:text-[#EDE8DF]">
                      I transferred money
                    </td>
                    <td className="p-3 font-mono text-[#8E1B1B] dark:text-[#F87171] font-bold">
                      Critical (Golden Hour)
                    </td>
                    <td className="p-3 text-[#5C5952] dark:text-[#9E988D] leading-relaxed">
                      Dial 1930 immediately. Contact your bank customer service to initiate transaction recall. File a formal complaint on cybercrime.gov.in with transaction reference numbers (UTR/RRN).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Known limits */}
          <section className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#FAF8F5] dark:bg-[#201E1B] p-5 rounded-sm">
            <h2 className="font-serif text-lg font-bold text-[#1C1B18] dark:text-[#EDE8DF] mb-2">
              {t.knownLimitsTitle}
            </h2>
            <div className="text-xs text-[#5C5952] dark:text-[#9E988D] space-y-2 leading-relaxed">
              <p>
                SafeNet is an automated, rules-based threat scanner designed to catch recognized patterns of Indian cyber fraud. It is not an official government agency and cannot recover stolen money directly.
              </p>
              <p>
                A &quot;Low Risk&quot; verdict indicates that no known scam signatures or malicious indicators were identified. Scammers continuously adapt their language and register new domains. When in doubt, always independently verify alerts by calling your bank or utility provider using official contact numbers from their verified website or card.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Complaint Generator Modal */}
      {showComplaintModal && analysisResult && (
        <ComplaintGenerator
          result={analysisResult}
          onClose={() => setShowComplaintModal(false)}
        />
      )}

      {/* WhatsApp Share Modal */}
      {showShareModal && analysisResult && (
        <WhatsAppShareModal
          result={analysisResult}
          onClose={() => setShowShareModal(false)}
        />
      )}

      <Footer />
    </>
  );
}
