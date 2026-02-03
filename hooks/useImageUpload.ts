"use client";

import { useState, useCallback } from "react";
import type { ImageState } from "@/types/watermark";
import {
  validateImageFile,
  fileToDataUrl,
  loadImageDimensions,
} from "@/lib/image-utils";

export function useImageUpload() {
  const [imageState, setImageState] = useState<ImageState>({
    file: null,
    dataUrl: null,
    width: 0,
    height: 0,
    isLoading: false,
    error: null,
  });

  const uploadImage = useCallback(async (file: File) => {
    // Reset state
    setImageState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Validate file
      const validation = validateImageFile(file);
      if (!validation.valid) {
        setImageState({
          file: null,
          dataUrl: null,
          width: 0,
          height: 0,
          isLoading: false,
          error: validation.error || "File không hợp lệ",
        });
        return;
      }

      // Convert to data URL
      const dataUrl = await fileToDataUrl(file);

      // Get dimensions
      const dimensions = await loadImageDimensions(dataUrl);

      // Update state with success
      setImageState({
        file,
        dataUrl,
        width: dimensions.width,
        height: dimensions.height,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      setImageState({
        file: null,
        dataUrl: null,
        width: 0,
        height: 0,
        isLoading: false,
        error: err instanceof Error ? err.message : "Lỗi không xác định",
      });
    }
  }, []);

  const clearImage = useCallback(() => {
    setImageState({
      file: null,
      dataUrl: null,
      width: 0,
      height: 0,
      isLoading: false,
      error: null,
    });
  }, []);

  return {
    imageState,
    uploadImage,
    clearImage,
  };
}
