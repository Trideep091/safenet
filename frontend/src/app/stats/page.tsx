"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { ChartLineUp, ArrowLeft, ShieldCheck, Spinner } from "@phosphor-icons/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageCode } from "@/types";

interface StatsSummary {
  total_analyzed: number;
  high_or_critical_percentage: number;
  top_scam_category: string;
  most_common_channel: string;
  active_rules_version: string;
  live_user_reports_count: number;
}

interface CategoryStat {
  category: string;
  label: string;
  count: number;
  percentage: number;
}

interface TimelineStat {
  date: string;
  label: string;
  total: number;
  high_risk: number;
  low_risk: number;
}

interface LanguageStat {
  code: string;
  language: string;
  count: number;
  percentage: number;
}

const PIE_COLORS = ["#1F4D3A", "#9A6A0B", "#B04A12", "#8E1B1B", "#2F6B4F", "#5C5952", "#8C877D"];

export default function StatsPage() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const [summary, setSummary] = useState<StatsSummary | null>(null);
  const [categories, setCategories] = useState<CategoryStat[]>([]);
  const [timeline, setTimeline] = useState<TimelineStat[]>([]);
  const [languages, setLanguages] = useState<LanguageStat[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [sumRes, catRes, timeRes, langRes] = await Promise.all([
          fetch("/api/stats/summary").then((r) => r.json()),
          fetch("/api/stats/categories").then((r) => r.json()),
          fetch("/api/stats/timeline?days=7").then((r) => r.json()),
          fetch("/api/stats/by-language").then((r) => r.json()),
        ]);
        setSummary(sumRes);
        setCategories(catRes);
        setTimeline(timeRes);
        setLanguages(langRes);
      } catch (err) {
        console.error("Failed to load aggregate stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <>
      <Header currentLang={lang} onLanguageChange={setLang} />

      <main className="max-w-5xl mx-auto px-4 py-8 grow">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5C5952] hover:text-[#1C1B18] mb-3"
          >
            <ArrowLeft size={14} />
            Back to verification tool
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B18] tracking-tight flex items-center gap-2">
            <ChartLineUp size={28} className="text-[#1F4D3A]" />
            Aggregate Cyber Threat Statistics
          </h1>
          <p className="text-sm text-[#5C5952] mt-1.5 leading-relaxed">
            Real-time aggregate data on scam patterns, language breakdowns, and threat volumes across Indian digital channels.
          </p>
        </div>

        {loading ? (
          <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-12 text-center rounded-sm">
            <Spinner size={24} className="animate-spin text-[#1F4D3A] mx-auto mb-2" />
            <span className="text-xs font-mono text-[#5C5952]">
              Loading aggregate incident statistics...
            </span>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Metric Cards */}
            {summary && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-4 rounded-sm">
                  <span className="text-[11px] font-mono text-[#5C5952] uppercase block">
                    Total Checks Completed
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#1C1B18] mt-1 block">
                    {summary.total_analyzed.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#8C877D] mt-1 block">
                    Public incident verifications
                  </span>
                </div>

                <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-4 rounded-sm">
                  <span className="text-[11px] font-mono text-[#5C5952] uppercase block">
                    Threat Detection Rate
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#B04A12] mt-1 block">
                    {summary.high_or_critical_percentage}%
                  </span>
                  <span className="text-[10px] text-[#8C877D] mt-1 block">
                    High or critical risk payloads
                  </span>
                </div>

                <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-4 rounded-sm">
                  <span className="text-[11px] font-mono text-[#5C5952] uppercase block">
                    Top Threat Category
                  </span>
                  <span className="font-serif text-base font-bold text-[#1C1B18] mt-1 block">
                    {summary.top_scam_category}
                  </span>
                  <span className="text-[10px] text-[#8C877D] mt-1 block">
                    Highest reported vector
                  </span>
                </div>

                <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-4 rounded-sm">
                  <span className="text-[11px] font-mono text-[#5C5952] uppercase block">
                    Active Rules Version
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#1F4D3A] mt-1 block">
                    {summary.active_rules_version}
                  </span>
                  <span className="text-[10px] text-[#8C877D] mt-1 block">
                    Deterministic baseline
                  </span>
                </div>
              </div>
            )}

            {/* Category Breakdown & Language Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Bar Chart */}
              <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
                <h3 className="font-serif font-bold text-sm text-[#1C1B18] mb-1">
                  Threat Categories Distribution
                </h3>
                <span className="text-xs text-[#5C5952] block mb-4">
                  Distribution of scam patterns identified across verified inputs
                </span>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={categories.slice(0, 6)}
                      layout="vertical"
                      margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
                    >
                      <XAxis type="number" tick={{ fontSize: 10, fill: "#5C5952" }} />
                      <YAxis
                        type="category"
                        dataKey="label"
                        tick={{ fontSize: 10, fill: "#1C1B18" }}
                        width={90}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FAF8F5",
                          borderColor: "#D8D2C5",
                          fontSize: "11px",
                          fontFamily: "var(--font-mono)",
                        }}
                      />
                      <Bar dataKey="count" fill="#1F4D3A" radius={[0, 2, 2, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Language Distribution */}
              <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
                <h3 className="font-serif font-bold text-sm text-[#1C1B18] mb-1">
                  Language and Script Breakdown
                </h3>
                <span className="text-xs text-[#5C5952] block mb-4">
                  Detections across Indic native scripts and Romanized messages
                </span>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={languages}
                        dataKey="count"
                        nameKey="language"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ name, percent }) =>
                          `${name}: ${((percent || 0) * 100).toFixed(0)}%`
                        }
                      >
                        {languages.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={PIE_COLORS[index % PIE_COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FAF8F5",
                          borderColor: "#D8D2C5",
                          fontSize: "11px",
                          fontFamily: "var(--font-mono)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* 7-Day Timeline Chart */}
            <div className="border border-[#D8D2C5] bg-[#FAF8F5] p-5 rounded-sm">
              <h3 className="font-serif font-bold text-sm text-[#1C1B18] mb-1">
                7-Day Threat Activity Trend
              </h3>
              <span className="text-xs text-[#5C5952] block mb-4">
                Daily volume of safe vs high-risk incidents analyzed
              </span>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={timeline}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#5C5952" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#5C5952" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FAF8F5",
                        borderColor: "#D8D2C5",
                        fontSize: "11px",
                        fontFamily: "var(--font-mono)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="total"
                      name="Total Checks"
                      stroke="#1F4D3A"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#1F4D3A" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="high_risk"
                      name="High / Critical Threats"
                      stroke="#B04A12"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#B04A12" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
