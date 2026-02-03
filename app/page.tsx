"use client";

import { useState, useCallback } from "react";
import { ImageUploader } from "@/components/ImageUploader";
import { WatermarkCanvas } from "@/components/WatermarkCanvas";
import { SettingsPanel } from "@/components/SettingsPanel";
import { ExportModal } from "@/components/ExportModal";
import { useImageUpload } from "@/hooks/useImageUpload";
import { useWatermark } from "@/hooks/useWatermark";
import { useLanguage } from "@/contexts/LanguageContext";
import { Download, Sparkles, Languages } from "lucide-react";

export default function Home() {
  const { imageState, uploadImage, clearImage } = useImageUpload();
  const { language, setLanguage, t } = useLanguage();
  const {
    config,
    exportOptions,
    updateConfig,
    updateExportOptions,
    exportImage,
  } = useWatermark();
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(
    null,
  );
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleCanvasReady = useCallback((canvas: HTMLCanvasElement) => {
    setCanvasElement(canvas);
  }, []);

  const handleExport = useCallback(async () => {
    if (canvasElement) {
      await exportImage(canvasElement);
    }
  }, [canvasElement, exportImage]);

  return (
    <main className="h-screen flex flex-col overflow-hidden bg-slate-900 text-slate-200">
      {/* App Header */}
      <header className="h-16 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-xl flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-3">
          <div>
            <img src="/icon-dqez.png" alt="Logo" className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              {t("appTitle")}{" "}
              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full tracking-wider font-semibold border border-blue-500/20">
                dqez
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === "en" ? "vi" : "en")}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-xs font-medium text-slate-400 hover:text-white transition-all"
          >
            <Languages size={14} />
            {language === "en" ? "EN" : "VI"}
          </button>

          {imageState.dataUrl && (
            <>
              <button
                onClick={clearImage}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {t("startOver")}
              </button>
              <button
                onClick={() => setIsExportModalOpen(true)}
                disabled={!canvasElement}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download size={16} />
                {t("exportImage")}
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {!imageState.dataUrl ? (
          // Empty State / Upload View
          <div className="w-full flex flex-col items-center justify-center p-6 relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl mix-blend-screen animate-pulse" />
            </div>

            <div className="relative z-10 w-full max-w-2xl text-center mb-12 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white via-blue-100 to-slate-300 mb-6 drop-shadow-sm">
                {t("pageTitle")}
              </h1>
              <p className="text-lg text-slate-400 max-w-lg mx-auto leading-relaxed">
                {t("pageSubtitle")}
              </p>
            </div>

            <ImageUploader
              onUpload={uploadImage}
              isLoading={imageState.isLoading}
              error={imageState.error}
            />

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fade-in-up animate-delay-200">
              {[
                t("featureLocal"),
                t("featurePreview"),
                t("featureQuality"),
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700/50 text-slate-400 text-sm"
                >
                  <Sparkles size={14} className="text-blue-400" /> {feature}
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Editor Workspace
          <>
            {/* Left: Canvas Area */}
            <div className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center p-8">
              <WatermarkCanvas
                imageDataUrl={imageState.dataUrl}
                config={config}
                onCanvasReady={handleCanvasReady}
              />
            </div>

            {/* Right: Settings Sidebar */}
            <div className="w-[360px] bg-slate-900/50 border-l border-slate-800/50 backdrop-blur-xl h-full flex flex-col z-20 shadow-2xl">
              <div className="flex-1 overflow-hidden p-6">
                <SettingsPanel config={config} onChange={updateConfig} />
              </div>
            </div>
          </>
        )}
      </div>

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        exportOptions={exportOptions}
        onUpdateOptions={updateExportOptions}
      />
    </main>
  );
}
