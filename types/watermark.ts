// Watermark configuration types
export interface WatermarkConfig {
  // Type of watermark
  type: "text" | "logo" | "both";

  // Text settings
  text: string;
  fontSize: number;
  fontFamily: string;

  // Logo settings
  logoUrl: string | null;
  logoWidth: number;

  // Common settings
  opacity: number; // 0-100
  color: string; // hex color
  rotation: number; // degrees, default 45
  spacing: number; // gap between watermarks in px
}

export interface ImageState {
  file: File | null;
  dataUrl: string | null;
  width: number;
  height: number;
  isLoading: boolean;
  error: string | null;
}

export interface ExportOptions {
  format: "png" | "jpeg";
  quality: number; // 0-100, for JPEG
  filename: string;
}
