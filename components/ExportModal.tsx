"use client";

import { useState } from "react";
import { Download, X, Check } from "lucide-react";
import type { ExportOptions } from "@/types/watermark";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: () => Promise<void>;
  exportOptions: ExportOptions;
  onUpdateOptions: (updates: Partial<ExportOptions>) => void;
}

import { useLanguage } from "@/contexts/LanguageContext";

export function ExportModal({
  isOpen,
  onClose,
  onExport,
  exportOptions,
  onUpdateOptions,
}: ExportModalProps) {
  const { t } = useLanguage();
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onExport();
      onClose();
    } catch (error) {
      console.error("Export failed:", error);
      alert(t("exportFailure"));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-all"
        onClick={onClose}
      />

      {/* Modal content */}
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800/50">
          <h2 className="text-xl font-semibold text-white">
            {t("exportModalTitle")}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Filename */}
          <div className="space-y-3">
            <label
              htmlFor="filename"
              className="text-sm font-medium text-slate-300"
            >
              {t("filenameLabel")}
            </label>
            <input
              id="filename"
              type="text"
              value={exportOptions.filename}
              onChange={(e) => onUpdateOptions({ filename: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
              placeholder={t("filenamePlaceholder")}
            />
          </div>

          {/* Format */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-300">
              {t("format")}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "png", label: "PNG", desc: t("bestQuality") },
                { id: "jpeg", label: "JPEG", desc: t("smallFileSize") },
              ].map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => onUpdateOptions({ format: fmt.id as never })}
                  className={`
                    relative flex flex-col items-center justify-center p-4 border rounded-xl transition-all
                    ${
                      exportOptions.format === fmt.id
                        ? "bg-blue-600/10 border-blue-500 text-blue-400"
                        : "bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-600/50 hover:bg-slate-900"
                    }
                  `}
                >
                  {exportOptions.format === fmt.id && (
                    <div className="absolute top-2 right-2 text-blue-500">
                      <Check size={14} />
                    </div>
                  )}
                  <span className="font-semibold text-sm">{fmt.label}</span>
                  <span className="text-xs opacity-60 mt-0.5">{fmt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quality (JPEG only) */}
          {exportOptions.format === "jpeg" && (
            <div className="space-y-3 animate-fade-in-up">
              <label
                htmlFor="quality"
                className="text-sm font-medium text-slate-300 flex justify-between"
              >
                {t("quality")}
                <span className="text-xs text-slate-500 bg-slate-950 px-2 py-0.5 rounded">
                  {exportOptions.quality}%
                </span>
              </label>
              <input
                id="quality"
                type="range"
                min="1"
                max="100"
                value={exportOptions.quality}
                onChange={(e) =>
                  onUpdateOptions({ quality: Number(e.target.value) })
                }
                className="w-full"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-950/30 border-t border-slate-800/50 flex gap-3 justify-end">
          <button
            className="px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg font-medium transition-colors"
            onClick={onClose}
            disabled={isExporting}
          >
            {t("cancel")}
          </button>
          <button
            className="flex items-center gap-2 px-6 py-2.5 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Download size={20} />
            )}
            {isExporting ? t("exporting") : t("download")}
          </button>
        </div>
      </div>
    </div>
  );
}

function Loader2({ size, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
