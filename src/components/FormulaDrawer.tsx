import React, { useEffect } from "react";
import { X, BookOpen } from "lucide-react";
import { FORMULA_CHEAT_SHEET } from "../data/lesson11Data";
import { Formula } from "./MathText";

interface FormulaDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const FormulaDrawer: React.FC<FormulaDrawerProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bảng tóm tắt công thức Bài 11"
    >
      <div
        className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-xl border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-sky-600" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Bảng công thức trọng tâm
              </h2>
              <p className="text-xs text-slate-500">
                Bài 11 · Tích vô hướng của hai vectơ · Toán 10 KNTT
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-600"
            aria-label="Đóng bảng công thức"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {FORMULA_CHEAT_SHEET.map((group) => (
            <section key={group.group} className="space-y-3">
              <h3 className="font-display text-sm font-semibold text-slate-700 border-b border-slate-100 pb-2">
                {group.group}
              </h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="text-xs font-medium text-slate-500 mb-1.5">
                      {item.label}
                    </div>
                    <div className="overflow-x-auto text-slate-900">
                      <Formula latex={item.formula} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
