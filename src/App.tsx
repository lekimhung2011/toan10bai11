/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen } from "lucide-react";
import { TheoryTab } from "./components/TheoryTab";
import { VectorLabTab } from "./components/VectorLabTab";
import { TextbookTab } from "./components/TextbookTab";
import { QuizTab } from "./components/QuizTab";
import { AiTutorTab } from "./components/AiTutorTab";
import { FormulaDrawer } from "./components/FormulaDrawer";

type TabId = "theory" | "lab" | "textbook" | "quiz" | "tutor";

const NAV_TABS: { id: TabId; label: string }[] = [
  { id: "theory", label: "Lý thuyết" },
  { id: "lab", label: "Phòng thí nghiệm" },
  { id: "textbook", label: "SGK Tương tác" },
  { id: "quiz", label: "Luyện tập" },
  { id: "tutor", label: "Gia sư AI" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("theory");
  const [formulaOpen, setFormulaOpen] = useState<boolean>(false);
  const [tutorPrefill, setTutorPrefill] = useState<string | null>(null);

  const handleAskTutor = (prompt: string) => {
    setTutorPrefill(prompt);
    setActiveTab("tutor");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar: Strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("theory");
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Toán 10 · Bài 11
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded-sm ${
                    isActive
                      ? "text-sky-700 font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-sky-600"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setFormulaOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Bảng công thức
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip (compact single row) */}
        <nav
          aria-label="Điều hướng di động"
          className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1.5"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? "bg-sky-50 text-sky-700 font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main id="top" className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === "theory" && (
          <TheoryTab
            onAskTutor={handleAskTutor}
            onGoToLab={() => {
              setActiveTab("lab");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
        {activeTab === "lab" && <VectorLabTab />}
        {activeTab === "textbook" && <TextbookTab onAskTutor={handleAskTutor} />}
        {activeTab === "quiz" && <QuizTab />}
        {activeTab === "tutor" && (
          <AiTutorTab
            prefillPrompt={tutorPrefill}
            onConsumePrefill={() => setTutorPrefill(null)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Toán 10 · Kết nối tri thức với cuộc sống · Bài 11: Tích vô hướng của hai vectơ (Trang 66–70)
          </span>
          <button
            type="button"
            onClick={() => setFormulaOpen(true)}
            className="font-medium text-slate-700 hover:text-sky-700 transition-colors"
          >
            Xem nhanh bảng công thức
          </button>
        </div>
      </footer>

      <FormulaDrawer open={formulaOpen} onClose={() => setFormulaOpen(false)} />
    </div>
  );
}
