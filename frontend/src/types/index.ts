export type RiskLevel = "low" | "medium" | "high" | "critical";

export type UserActionState = "not_acted" | "clicked" | "paid";

export type InputChannel = "text" | "email" | "url" | "qr" | "screenshot" | "apk";

export type LanguageCode = "en" | "hi" | "bn" | "mr" | "kn";

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  priority: number;
  emergency: boolean;
  link?: string;
}

export interface ReasonCode {
  code: string;
  label: string;
  explanation: string;
  severity: RiskLevel;
}

export interface DomainIndicator {
  domain: string;
  is_suspicious_tld: boolean;
  is_shortener: boolean;
  is_ip_address: boolean;
  is_punycode: boolean;
  is_target_lookalike: boolean;
  targeted_entity?: string;
  is_allowlisted: boolean;
}

export interface ApkIndicators {
  permissions: Array<{
    permission: string;
    name: string;
    risk_level: string;
    description: string;
    abuse_scenario: string;
  }>;
  predatory_loan_clauses: string[];
  file_size: number;
}

export interface AnalysisResponse {
  incident_id: string;
  risk_level: RiskLevel;
  score: number;
  category: string;
  language: string;
  user_action_state: UserActionState;
  reasons: ReasonCode[];
  actions: ActionItem[];
  indicators: string[];
  emergency_numbers: string[];
  official_portals: string[];
  share_text?: string;
  domain_indicators?: DomainIndicator[];
  apk_indicators?: ApkIndicators;
  rules_version: string;
  ml_status?: {
    ml_model_active: boolean;
    engine: string;
    model_path?: string;
  };
  disclaimer: string;
}

export interface SampleItem {
  id: string;
  label: string;
  category: string;
  channel: InputChannel;
  content: string;
  emailMetadata?: {
    subject: string;
    from: string;
    replyTo?: string;
  };
}
