"use client";

import { useState, useCallback } from "react";
import type { WatermarkConfig, ExportOptions } from "@/types/watermark";
import {
  DEFAULT_WATERMARK_CONFIG,
  DEFAULT_EXPORT_OPTIONS,
} from "@/lib/constants";
import { downloadCanvas } from "@/lib/watermark-renderer";

export function useWatermark() {
  const [config, setConfig] = useState<WatermarkConfig>(
    DEFAULT_WATERMARK_CONFIG,
  );
  const [exportOptions, setExportOptions] = useState<ExportOptions>(
    DEFAULT_EXPORT_OPTIONS,
  );

  const updateConfig = useCallback((updates: Partial<WatermarkConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const updateExportOptions = useCallback((updates: Partial<ExportOptions>) => {
    setExportOptions((prev) => ({ ...prev, ...updates }));
  }, []);

  const exportImage = useCallback(
    async (canvas: HTMLCanvasElement) => {
      try {
        await downloadCanvas(
          canvas,
          exportOptions.filename,
          exportOptions.format,
          exportOptions.quality,
        );
      } catch (error) {
        console.error("Export failed:", error);
        throw error;
      }
    },
    [exportOptions],
  );

  return {
    config,
    exportOptions,
    updateConfig,
    updateExportOptions,
    exportImage,
  };
}
