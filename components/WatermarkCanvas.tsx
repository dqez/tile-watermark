"use client";

import { useEffect, useRef, useState } from "react";
import type { WatermarkConfig } from "@/types/watermark";
import { renderWatermarkAsync } from "@/lib/watermark-renderer";
import { Loader2 } from "lucide-react";

interface WatermarkCanvasProps {
  imageDataUrl: string;
  config: WatermarkConfig;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

export function WatermarkCanvas({
  imageDataUrl,
  config,
  onCanvasReady,
}: WatermarkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsRendering(true);

    // Load image
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = async () => {
      try {
        await renderWatermarkAsync(canvas, img, config);
        onCanvasReady?.(canvas);
      } catch (error) {
        console.error("Watermark rendering failed:", error);
      } finally {
        setIsRendering(false);
      }
    };

    img.src = imageDataUrl;
  }, [imageDataUrl, config, onCanvasReady]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center p-8 overflow-hidden bg-slate-950/50 rounded-2xl border border-slate-800 backdrop-blur-sm"
    >
      <div className="relative shadow-2xl shadow-black/50 rounded-lg overflow-hidden transition-all duration-300">
        {isRendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-10 transition-opacity">
            <Loader2 className="animate-spin text-blue-400" size={32} />
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="max-w-full max-h-[70vh] object-contain block"
        />
      </div>

      {/* Background Pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #334155 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}
