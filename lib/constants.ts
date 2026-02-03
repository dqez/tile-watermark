// File size limits
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

// Supported formats
export const SUPPORTED_FORMATS = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
];
export const SUPPORTED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

// Default watermark configuration
export const DEFAULT_WATERMARK_CONFIG = {
  type: "text" as const,
  text: "WATERMARK",
  fontSize: 32,
  fontFamily: "Poppins",
  logoUrl: null,
  logoWidth: 100,
  opacity: 30,
  color: "#3B82F6",
  rotation: 45,
  spacing: 120,
};

// Export defaults
export const DEFAULT_EXPORT_OPTIONS = {
  format: "png" as const,
  quality: 90,
  filename: "watermarked-image",
};

// Canvas rendering settings
export const CANVAS_PADDING = 50; // padding around canvas for better UX
export const MAX_CANVAS_WIDTH = 1920; // max width for preview canvas
export const MAX_CANVAS_HEIGHT = 1080; // max height for preview canvas
