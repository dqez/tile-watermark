"use client";

import { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, FileWarning } from "lucide-react";

interface ImageUploaderProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
  error: string | null;
}

import { useLanguage } from "@/contexts/LanguageContext";

export function ImageUploader({
  onUpload,
  isLoading,
  error,
}: ImageUploaderProps) {
  const { t } = useLanguage();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        onUpload(file);
      }
    },
    [onUpload],
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onUpload(file);
      }
    },
    [onUpload],
  );

  return (
    <div className="w-full max-w-xl mx-auto animate-fade-in-up">
      <div
        className={`
          relative overflow-hidden group
          border-2 border-dashed rounded-2xl
          transition-all duration-300 ease-out
          cursor-pointer
          ${
            isDragOver
              ? "border-blue-500 bg-blue-500/10 scale-[1.02]"
              : "border-slate-700 hover:border-blue-400 hover:bg-slate-800/50"
          }
          glass-panel p-12 text-center
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className={`
            p-4 rounded-full transition-all duration-300
            ${isDragOver ? "bg-blue-500/20 text-blue-400" : "bg-slate-800 text-slate-400 group-hover:bg-blue-500/10 group-hover:text-blue-400"}
          `}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-current" />
            ) : (
              <Upload size={32} strokeWidth={1.5} />
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-slate-200">
              {isDragOver ? t("dropZoneDragOver") : t("dropZoneIdle")}
            </h3>
            <p className="text-slate-400 text-sm">{t("dropZoneSubtitle")}</p>
          </div>

          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 font-medium bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-800">
            <ImageIcon size={14} /> PNG, JPG, WebP
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            Max 10MB
          </div>
        </div>
      </div>

      <input
        id="file-input"
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        onChange={handleFileInput}
        className="hidden"
      />

      {error && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm animate-fade-in-up">
          <FileWarning size={18} />
          {error}
        </div>
      )}
    </div>
  );
}
