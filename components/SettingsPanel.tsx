"use client";

import type { WatermarkConfig } from "@/types/watermark";
import {
  Type,
  Image as ImageIcon,
  Layers,
  X,
  Move,
  RotateCcw,
} from "lucide-react";

interface SettingsPanelProps {
  config: WatermarkConfig;
  onChange: (updates: Partial<WatermarkConfig>) => void;
}

import { useLanguage } from "@/contexts/LanguageContext";

export function SettingsPanel({ config, onChange }: SettingsPanelProps) {
  const { t } = useLanguage();
  return (
    <div className="glass-panel rounded-2xl p-6 space-y-8 h-full overflow-y-auto animate-fade-in-up animate-delay-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Layers size={18} className="text-blue-400" />
          {t("settingsTitle")}
        </h2>
      </div>

      {/* Watermark Type Segmented Control */}
      <div className="p-1 bg-slate-900/80 rounded-xl flex gap-1 border border-slate-800">
        {[
          { id: "text", icon: Type, label: t("typeText") },
          { id: "logo", icon: ImageIcon, label: t("typeLogo") },
          { id: "both", icon: Layers, label: t("typeBoth") },
        ].map((type) => (
          <button
            key={type.id}
            onClick={() => onChange({ type: type.id as never })}
            className={`
              flex-1 flex items-center justify-center gap-2 py-2 px-2 rounded-lg text-sm font-medium transition-all min-w-0
              ${
                config.type === type.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }
            `}
          >
            <type.icon size={16} />
            {type.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {/* Content Section */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t("contentSection")}
          </h3>

          {(config.type === "text" || config.type === "both") && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                {t("textContent")}
              </label>
              <input
                type="text"
                value={config.text}
                onChange={(e) => onChange({ text: e.target.value })}
                className="w-full bg-slate-900/80 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                placeholder={t("textPlaceholder")}
              />
            </div>
          )}

          {(config.type === "logo" || config.type === "both") && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                {t("uploadLogo")}
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) =>
                        onChange({ logoUrl: ev.target?.result as string });
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="block w-full text-sm text-slate-400
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-xs file:font-semibold
                    file:bg-blue-500/10 file:text-blue-400
                    hover:file:bg-blue-500/20
                    cursor-pointer"
                />
                {config.logoUrl && (
                  <button
                    onClick={() => onChange({ logoUrl: null })}
                    className="absolute right-0 top-0 p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Appearance Section */}
        <section className="space-y-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t("appearanceSection")}
          </h3>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              {t("color")}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.color}
                onChange={(e) => onChange({ color: e.target.value })}
                className="h-9 w-9 p-0.5 rounded bg-transparent border border-slate-700 cursor-pointer"
              />
              <input
                type="text"
                value={config.color}
                onChange={(e) => onChange({ color: e.target.value })}
                className="flex-1 bg-slate-900/50 border border-slate-700 rounded h-9 px-3 text-xs font-mono text-slate-300 uppercase"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-300 flex justify-between">
              {t("opacity")}
              <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                {config.opacity}%
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={config.opacity}
              onChange={(e) => onChange({ opacity: Number(e.target.value) })}
            />
          </div>

          {(config.type === "text" || config.type === "both") && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-300 flex justify-between">
                {t("fontSize")}
                <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                  {config.fontSize}px
                </span>
              </label>
              <input
                type="range"
                min="12"
                max="200"
                value={config.fontSize}
                onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
              />
            </div>
          )}

          {(config.type === "logo" || config.type === "both") && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-300 flex justify-between">
                {t("logoSize")}
                <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                  {config.logoWidth}px
                </span>
              </label>
              <input
                type="range"
                min="20"
                max="400"
                value={config.logoWidth}
                onChange={(e) =>
                  onChange({ logoWidth: Number(e.target.value) })
                }
              />
            </div>
          )}
        </section>

        {/* Layout Section */}
        <section className="space-y-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
            <Move size={12} /> {t("layoutSection")}
          </h3>

          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-300 flex justify-between">
              {t("gapSpacing")}
              <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                {config.spacing}px
              </span>
            </label>
            <input
              type="range"
              min="20"
              max="500"
              value={config.spacing}
              onChange={(e) => onChange({ spacing: Number(e.target.value) })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-300 flex justify-between">
              {t("angle")}
              <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded flex items-center gap-1">
                <RotateCcw size={10} /> {config.rotation}°
              </span>
            </label>
            <input
              type="range"
              min="-90"
              max="90"
              value={config.rotation}
              onChange={(e) => onChange({ rotation: Number(e.target.value) })}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
