import type { WatermarkConfig } from "@/types/watermark";

/**
 * Render watermark pattern on canvas
 */
export function renderWatermark(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  config: WatermarkConfig,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Set canvas size to match image
  canvas.width = image.width;
  canvas.height = image.height;

  // Draw original image
  ctx.drawImage(image, 0, 0);

  // Set watermark opacity
  ctx.globalAlpha = config.opacity / 100;

  // Calculate diagonal pattern
  const spacing = config.spacing;
  const angle = (config.rotation * Math.PI) / 180;

  // Calculate bounds for diagonal pattern
  const diagonal = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
  const patternSize = spacing * 2;

  // Save context state
  ctx.save();

  // Move to center and rotate
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(angle);
  ctx.translate(-canvas.width / 2, -canvas.height / 2);

  // Draw pattern across entire canvas
  for (let x = -diagonal; x < diagonal + canvas.width; x += patternSize) {
    for (let y = -diagonal; y < diagonal + canvas.height; y += patternSize) {
      // Draw based on watermark type
      if (config.type === "text" || config.type === "both") {
        drawText(ctx, config, x, y);
      }

      if (
        (config.type === "logo" || config.type === "both") &&
        config.logoUrl
      ) {
        // Logo rendering will be handled separately with image loading
        // For now, we'll just draw text
      }
    }
  }

  // Restore context
  ctx.restore();
  ctx.globalAlpha = 1;
}

/**
 * Draw text watermark at position
 */
function drawText(
  ctx: CanvasRenderingContext2D,
  config: WatermarkConfig,
  x: number,
  y: number,
): void {
  ctx.fillStyle = config.color;
  ctx.font = `600 ${config.fontSize}px ${config.fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(config.text, x, y);
}

/**
 * Render watermark with logo support
 * This version handles async logo loading
 */
export async function renderWatermarkAsync(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  config: WatermarkConfig,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      reject(new Error("Cannot get canvas context"));
      return;
    }

    // Set canvas size
    canvas.width = image.width;
    canvas.height = image.height;

    // Draw original image
    ctx.drawImage(image, 0, 0);

    // If logo is needed, load it first
    if ((config.type === "logo" || config.type === "both") && config.logoUrl) {
      const logoImg = new Image();
      logoImg.crossOrigin = "anonymous";

      logoImg.onload = () => {
        renderWithLogo(ctx, canvas, config, logoImg);
        resolve();
      };

      logoImg.onerror = () => {
        // Fallback to text only if logo fails
        renderTextOnly(ctx, canvas, config);
        resolve();
      };

      logoImg.src = config.logoUrl;
    } else {
      // Text only
      renderTextOnly(ctx, canvas, config);
      resolve();
    }
  });
}

/**
 * Render text-only watermark
 */
function renderTextOnly(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  config: WatermarkConfig,
): void {
  ctx.globalAlpha = config.opacity / 100;

  const spacing = config.spacing;
  const angle = (config.rotation * Math.PI) / 180;
  const diagonal = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
  const patternSize = spacing * 2;

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(angle);
  ctx.translate(-canvas.width / 2, -canvas.height / 2);

  for (let x = -diagonal; x < diagonal + canvas.width; x += patternSize) {
    for (let y = -diagonal; y < diagonal + canvas.height; y += patternSize) {
      drawText(ctx, config, x, y);
    }
  }

  ctx.restore();
  ctx.globalAlpha = 1;
}

/**
 * Render watermark with logo
 */
function renderWithLogo(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  config: WatermarkConfig,
  logoImg: HTMLImageElement,
): void {
  ctx.globalAlpha = config.opacity / 100;

  const spacing = config.spacing;
  const angle = (config.rotation * Math.PI) / 180;
  const diagonal = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
  const patternSize = spacing * 2;

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(angle);
  ctx.translate(-canvas.width / 2, -canvas.height / 2);

  for (let x = -diagonal; x < diagonal + canvas.width; x += patternSize) {
    for (let y = -diagonal; y < diagonal + canvas.height; y += patternSize) {
      if (config.type === "logo" || config.type === "both") {
        // Draw logo
        const logoHeight = (config.logoWidth * logoImg.height) / logoImg.width;
        ctx.drawImage(
          logoImg,
          x - config.logoWidth / 2,
          y - logoHeight / 2,
          config.logoWidth,
          logoHeight,
        );
      }

      if (config.type === "both") {
        // Draw text below logo
        const logoHeight = (config.logoWidth * logoImg.height) / logoImg.width;
        drawText(ctx, config, x, y + logoHeight / 2 + config.fontSize / 2 + 10);
      } else if (config.type === "text") {
        drawText(ctx, config, x, y);
      }
    }
  }

  ctx.restore();
  ctx.globalAlpha = 1;
}

/**
 * Export canvas to blob
 */
export function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: "png" | "jpeg",
  quality: number = 0.9,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const mimeType = format === "png" ? "image/png" : "image/jpeg";

    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Failed to create blob"));
        }
      },
      mimeType,
      quality / 100,
    );
  });
}

/**
 * Download canvas as file
 */
export async function downloadCanvas(
  canvas: HTMLCanvasElement,
  filename: string,
  format: "png" | "jpeg",
  quality: number = 90,
): Promise<void> {
  const blob = await canvasToBlob(canvas, format, quality);
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.${format}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
