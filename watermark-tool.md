# Watermark Tool - Frontend Image Watermarking

## Overview

Tool đóng watermark vào ảnh chạy hoàn toàn ở frontend (client-side). Người dùng upload ảnh, cấu hình watermark (text/logo/cả hai), xem preview real-time, và tải về với format mong muốn.

**Project Type:** WEB (Frontend-only)  
**Primary Agent:** `frontend-specialist`  
**Design System:** [MASTER.md](file:///e:/NextjsFolder/tile-mark-2/tile-watermark/design-system/watermark-studio/MASTER.md)

---

## Success Criteria

| #   | Criteria               | Measurement                                      |
| --- | ---------------------- | ------------------------------------------------ |
| 1   | Upload ảnh hoạt động   | Drag & drop + click upload, hỗ trợ PNG/JPEG/WebP |
| 2   | Giới hạn 10MB          | Hiển thị lỗi nếu file > 10MB                     |
| 3   | Watermark chéo lặp lại | Pattern diagonal, không đè quá nhiều             |
| 4   | Tùy chỉnh watermark    | Text, logo, hoặc cả hai                          |
| 5   | Settings đầy đủ        | Opacity, color, font size, khoảng cách           |
| 6   | Preview real-time      | Thay đổi settings → preview cập nhật ngay        |
| 7   | Export 2 format        | PNG và JPEG với quality options                  |
| 8   | Code extensible        | Architecture dễ mở rộng thêm features            |

---

## Tech Stack

| Layer     | Technology                | Rationale                                |
| --------- | ------------------------- | ---------------------------------------- |
| Framework | Next.js (existing)        | Đã setup sẵn trong project               |
| Rendering | Canvas API                | Native browser, không cần thư viện ngoài |
| State     | React useState/useReducer | Đơn giản, đủ cho scope này               |
| Styling   | CSS (design system)       | Tuân theo MASTER.md                      |
| Icons     | Lucide React              | Consistent với anti-pattern rules        |

---

## File Structure

```
app/
├── page.tsx                    # Main watermark tool page
├── globals.css                 # Global styles (existing)
├── layout.tsx                  # Root layout (existing)
│
├── components/
│   ├── ImageUploader.tsx       # Drag & drop upload zone
│   ├── WatermarkCanvas.tsx     # Canvas rendering + preview
│   ├── SettingsPanel.tsx       # All watermark settings
│   ├── ExportModal.tsx         # Export options modal
│   └── ui/
│       ├── Slider.tsx          # Custom slider for opacity/size
│       ├── ColorPicker.tsx     # Color selection
│       └── Button.tsx          # Styled button
│
├── hooks/
│   ├── useWatermark.ts         # Watermark logic & state
│   └── useImageUpload.ts       # File handling & validation
│
├── lib/
│   ├── watermark-renderer.ts   # Canvas watermark drawing logic
│   ├── image-utils.ts          # Image processing utilities
│   └── constants.ts            # Default values, limits
│
└── types/
    └── watermark.ts            # TypeScript interfaces
```

---

## Task Breakdown

### Phase 1: Foundation (P0)

#### Task 1.1: Types & Constants

- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `react-best-practices`
- **Files:** `types/watermark.ts`, `lib/constants.ts`
- **INPUT:** Requirements từ user
- **OUTPUT:**
  - `WatermarkConfig` interface (text, logo, opacity, color, fontSize, spacing, angle)
  - `ImageState` interface (file, dimensions, dataUrl)
  - Constants (MAX_FILE_SIZE, DEFAULT_OPACITY, SUPPORTED_FORMATS)
- **VERIFY:** TypeScript compiles without errors

#### Task 1.2: Image Upload Hook

- **Agent:** `frontend-specialist`
- **Skills:** `react-best-practices`, `clean-code`
- **Files:** `hooks/useImageUpload.ts`, `lib/image-utils.ts`
- **INPUT:** File from user
- **OUTPUT:**
  - Validate file type (PNG/JPEG/WebP)
  - Validate file size (≤ 10MB)
  - Convert to dataUrl for preview
  - Extract dimensions
- **VERIFY:**
  - Upload valid image → success
  - Upload > 10MB → error message
  - Upload non-image → error message

---

### Phase 2: Core Rendering (P1)

#### Task 2.1: Watermark Renderer

- **Agent:** `frontend-specialist`
- **Skills:** `react-best-practices`, `clean-code`
- **Files:** `lib/watermark-renderer.ts`
- **INPUT:** Image + WatermarkConfig
- **OUTPUT:**
  - Function `renderWatermark(canvas, image, config)`
  - Diagonal pattern với rotation
  - Repeating tiles không overlap quá nhiều
  - Support text, logo, hoặc cả hai
- **VERIFY:** Canvas hiển thị watermark pattern đúng

#### Task 2.2: Canvas Component

- **Agent:** `frontend-specialist`
- **Skills:** `react-best-practices`, `frontend-design`
- **Files:** `components/WatermarkCanvas.tsx`
- **INPUT:** ImageState + WatermarkConfig
- **OUTPUT:**
  - Canvas element với preview
  - Real-time update khi config thay đổi
  - Responsive sizing
- **VERIFY:** Preview updates khi thay đổi settings

---

### Phase 3: UI Components (P2)

#### Task 3.1: Image Uploader

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `react-best-practices`
- **Files:** `components/ImageUploader.tsx`
- **INPUT:** onUpload callback
- **OUTPUT:**
  - Drag & drop zone
  - Click to upload
  - Loading state
  - Error display
  - Design theo MASTER.md (dark theme, blue accent)
- **VERIFY:** Drag & drop works, error hiển thị đúng

#### Task 3.2: Settings Panel

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `react-best-practices`
- **Files:** `components/SettingsPanel.tsx`
- **INPUT:** WatermarkConfig, onChange callback
- **OUTPUT:**
  - Watermark Type toggle (Text / Logo / Both)
  - Text input (khi type = text hoặc both)
  - Logo upload (khi type = logo hoặc both)
  - Opacity slider (0-100%)
  - Color picker
  - Font size slider
  - Spacing slider
  - Angle input (default 45°)
- **VERIFY:** Tất cả controls hoạt động, onChange trigger đúng

#### Task 3.3: UI Components

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **Files:** `components/ui/Slider.tsx`, `components/ui/ColorPicker.tsx`, `components/ui/Button.tsx`
- **INPUT:** Design system specs
- **OUTPUT:** Reusable UI components theo MASTER.md
- **VERIFY:** Components render đúng, accessible

#### Task 3.4: Export Modal

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `react-best-practices`
- **Files:** `components/ExportModal.tsx`
- **INPUT:** Canvas element
- **OUTPUT:**
  - Format selection (PNG/JPEG)
  - Quality slider (cho JPEG)
  - Download button
  - Filename input
- **VERIFY:** Download file đúng format và quality

---

### Phase 4: Integration (P3)

#### Task 4.1: Main Hook

- **Agent:** `frontend-specialist`
- **Skills:** `react-best-practices`, `clean-code`
- **Files:** `hooks/useWatermark.ts`
- **INPUT:** All previous implementations
- **OUTPUT:**
  - State management cho toàn bộ flow
  - Actions: uploadImage, updateConfig, exportImage
  - Derived states: canExport, isLoading
- **VERIFY:** State flows correctly qua các components

#### Task 4.2: Main Page

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `react-best-practices`
- **Files:** `app/page.tsx`
- **INPUT:** All components + hooks
- **OUTPUT:**
  - Layout: Upload zone → Preview + Settings side-by-side
  - Responsive (mobile: stacked, desktop: side-by-side)
  - Export button trigger modal
  - Toàn bộ flow hoạt động
- **VERIFY:** E2E flow từ upload → preview → export

---

## Phase X: Verification

### Automated Checks

```bash
# TypeScript
npx tsc --noEmit

# Lint
npm run lint

# Build
npm run build
```

### Manual Testing

| Test Case          | Steps                                | Expected          |
| ------------------ | ------------------------------------ | ----------------- |
| Upload valid image | Drag PNG vào upload zone             | Preview hiển thị  |
| Upload > 10MB      | Drag file lớn                        | Error message     |
| Text watermark     | Nhập text, chọn màu, opacity         | Preview real-time |
| Logo watermark     | Upload logo, adjust size             | Preview real-time |
| Both watermark     | Enable cả text + logo                | Cả hai hiển thị   |
| Export PNG         | Click export, chọn PNG, download     | File PNG valid    |
| Export JPEG        | Click export, chọn JPEG, set quality | File JPEG valid   |
| Mobile responsive  | Resize browser                       | Layout adapts     |

### Design Compliance

- [ ] Màu sắc theo MASTER.md (Blue #3B82F6, Dark #0F172A)
- [ ] Typography: Poppins + Open Sans
- [ ] Shadows & transitions theo spec
- [ ] No emojis as icons
- [ ] cursor:pointer on clickable elements
- [ ] Focus states visible
- [ ] Contrast ratio ≥ 4.5:1

---

## Risk & Mitigation

| Risk                      | Impact              | Mitigation                            |
| ------------------------- | ------------------- | ------------------------------------- |
| Large image lag preview   | UX delay            | Debounce config changes, show loading |
| Logo transparency issues  | Visual bug          | Handle alpha channel properly         |
| Mobile Canvas performance | Slow rendering      | Reduce canvas size on mobile          |
| Cross-browser Canvas      | Inconsistent output | Test Safari, Firefox, Chrome          |

---

## Extension Points (Future)

Kiến trúc được thiết kế để dễ mở rộng:

1. **Thêm watermark type:** Thêm case trong `watermark-renderer.ts`
2. **Thêm font options:** Extend `WatermarkConfig.fontFamily`
3. **Batch processing:** Loop qua nhiều images với same config
4. **Preset templates:** Lưu & load configs từ localStorage
5. **Undo/Redo:** Thêm history stack vào `useWatermark`
