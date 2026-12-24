const PHOTO_STORAGE_KEY = 'ib_scholar_profile_photo_v1';
const PHOTO_RAW_STORAGE_KEY = 'ib_scholar_profile_photo_raw_v1';
const PHOTO_SOURCE_KEY = 'ib_scholar_profile_photo_source_v1';
const PFP_ADJUST_KEY = 'ib_scholar_pfp_adjust_v1';

export type ProfilePhotoSource = 'avatar' | 'uploaded' | 'google';
export type PhotoFilterId = 'none' | 'warm' | 'crisp' | 'soft' | 'bw';
export type PfpRingStyleId = 'none' | 'clean' | 'accent' | 'gold' | 'pixel';

export type ProfilePictureAdjustments = {
  // Uploaded photo crop/transform parameters
  zoom: number; // 1.0 .. 3.0
  offsetX: number; // -100 .. 100 (% of overflow or frame)
  offsetY: number; // -100 .. 100
  rotation: number; // -180 .. 180 degrees
  brightness: number; // 80 .. 125 (%)
  filter: PhotoFilterId;
  // Built-in avatar PFP parameters
  avatarScale: number; // 0.75 .. 1.35
  avatarOffsetX: number; // -20 .. 20 (%)
  avatarOffsetY: number; // -20 .. 20 (%)
  ringStyle: PfpRingStyleId;
};

export const DEFAULT_PFP_ADJUSTMENTS: ProfilePictureAdjustments = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  rotation: 0,
  brightness: 100,
  filter: 'none',
  avatarScale: 1,
  avatarOffsetX: 0,
  avatarOffsetY: 0,
  ringStyle: 'none',
};

export const PHOTO_FILTER_OPTIONS: {
  id: PhotoFilterId;
  label: string;
  cssFilter: string;
}[] = [
  { id: 'none', label: 'Original', cssFilter: '' },
  { id: 'warm', label: 'Warm', cssFilter: 'sepia(0.18) saturate(1.18)' },
  { id: 'crisp', label: 'Crisp', cssFilter: 'contrast(1.14) saturate(1.12)' },
  { id: 'soft', label: 'Soft', cssFilter: 'contrast(0.94) saturate(0.92) brightness(1.05)' },
  { id: 'bw', label: 'Mono', cssFilter: 'grayscale(1) contrast(1.08)' },
];

export const PFP_RING_OPTIONS: {
  id: PfpRingStyleId;
  label: string;
  ringClass: string;
}[] = [
  { id: 'none', label: 'Clean', ringClass: '' },
  { id: 'clean', label: 'White Ring', ringClass: 'ring-2 ring-white shadow-sm' },
  { id: 'accent', label: 'Theme Accent', ringClass: 'ring-2 ring-[var(--accent-500)] ring-offset-1' },
  { id: 'gold', label: 'Scholar Gold', ringClass: 'ring-2 ring-amber-400 ring-offset-1' },
  { id: 'pixel', label: 'Pixel Frame', ringClass: 'ring-2 ring-slate-900 shadow-[2px_2px_0_0_#0f172a]' },
];

export function sanitizePfpAdjustments(raw: unknown): ProfilePictureAdjustments {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PFP_ADJUSTMENTS };
  const obj = raw as Record<string, unknown>;
  const clampNum = (v: unknown, min: number, max: number, fallback: number) => {
    const n = typeof v === 'number' && Number.isFinite(v) ? v : fallback;
    return Math.max(min, Math.min(max, n));
  };
  const validFilters = new Set<string>(PHOTO_FILTER_OPTIONS.map((f) => f.id));
  const validRings = new Set<string>(PFP_RING_OPTIONS.map((r) => r.id));

  return {
    zoom: clampNum(obj.zoom, 1, 3, DEFAULT_PFP_ADJUSTMENTS.zoom),
    offsetX: clampNum(obj.offsetX, -100, 100, DEFAULT_PFP_ADJUSTMENTS.offsetX),
    offsetY: clampNum(obj.offsetY, -100, 100, DEFAULT_PFP_ADJUSTMENTS.offsetY),
    rotation: clampNum(obj.rotation, -180, 180, DEFAULT_PFP_ADJUSTMENTS.rotation),
    brightness: clampNum(obj.brightness, 80, 125, DEFAULT_PFP_ADJUSTMENTS.brightness),
    filter: validFilters.has(String(obj.filter))
      ? (obj.filter as PhotoFilterId)
      : DEFAULT_PFP_ADJUSTMENTS.filter,
    avatarScale: clampNum(obj.avatarScale, 0.75, 1.35, DEFAULT_PFP_ADJUSTMENTS.avatarScale),
    avatarOffsetX: clampNum(obj.avatarOffsetX, -20, 20, DEFAULT_PFP_ADJUSTMENTS.avatarOffsetX),
    avatarOffsetY: clampNum(obj.avatarOffsetY, -20, 20, DEFAULT_PFP_ADJUSTMENTS.avatarOffsetY),
    ringStyle: validRings.has(String(obj.ringStyle))
      ? (obj.ringStyle as PfpRingStyleId)
      : DEFAULT_PFP_ADJUSTMENTS.ringStyle,
  };
}

export function loadLocalPfpAdjustments(): ProfilePictureAdjustments {
  try {
    const raw = window.localStorage.getItem(PFP_ADJUST_KEY);
    if (!raw) return { ...DEFAULT_PFP_ADJUSTMENTS };
    return sanitizePfpAdjustments(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PFP_ADJUSTMENTS };
  }
}

export function saveLocalPfpAdjustments(adj: ProfilePictureAdjustments): void {
  try {
    window.localStorage.setItem(PFP_ADJUST_KEY, JSON.stringify(sanitizePfpAdjustments(adj)));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocalProfilePhoto(): string | null {
  try {
    const val = window.localStorage.getItem(PHOTO_STORAGE_KEY);
    if (val && val.startsWith('data:image/')) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLocalProfilePhoto(dataUrl: string | null): void {
  try {
    if (!dataUrl) {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } else if (dataUrl.startsWith('data:image/')) {
      window.localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocalRawProfilePhoto(): string | null {
  try {
    const val = window.localStorage.getItem(PHOTO_RAW_STORAGE_KEY);
    if (val && val.startsWith('data:image/')) {
      return val;
    }
    return loadLocalProfilePhoto();
  } catch {
    return loadLocalProfilePhoto();
  }
}

export function saveLocalRawProfilePhoto(dataUrl: string | null): void {
  try {
    if (!dataUrl) {
      window.localStorage.removeItem(PHOTO_RAW_STORAGE_KEY);
    } else if (dataUrl.startsWith('data:image/')) {
      window.localStorage.setItem(PHOTO_RAW_STORAGE_KEY, dataUrl);
    }
  } catch {
    // Ignore storage quota errors if raw photo exceeds localStorage limit
  }
}

export function loadLocalPhotoSource(): ProfilePhotoSource {
  try {
    const val = window.localStorage.getItem(PHOTO_SOURCE_KEY);
    if (val === 'uploaded' || val === 'google' || val === 'avatar') {
      return val;
    }
    return loadLocalProfilePhoto() ? 'uploaded' : 'avatar';
  } catch {
    return 'avatar';
  }
}

export function saveLocalPhotoSource(source: ProfilePhotoSource): void {
  try {
    window.localStorage.setItem(PHOTO_SOURCE_KEY, source);
  } catch {
    // Ignore storage quota errors
  }
}

export function buildCssFilterString(filter: PhotoFilterId, brightness: number): string {
  const preset = PHOTO_FILTER_OPTIONS.find((f) => f.id === filter)?.cssFilter || '';
  const brightPart = brightness !== 100 ? `brightness(${(brightness / 100).toFixed(2)})` : '';
  return [preset, brightPart].filter(Boolean).join(' ') || 'none';
}

/**
 * Downscales an uploaded File into a clean max-640px source data URL so it can be
 * re-cropped, zoomed, panned, rotated, and filtered anytime without re-uploading.
 */
export function prepareRawProfilePhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select an image file (PNG, JPG, WebP, or GIF).'));
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      reject(new Error('Image is too large. Please choose a photo under 15 MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src) {
        reject(new Error('Could not read the selected photo.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const natW = img.naturalWidth || img.width;
        const natH = img.naturalHeight || img.height;
        const maxSide = 640;
        const scale = Math.min(1, maxSide / Math.max(natW, natH));
        const outW = Math.max(1, Math.round(natW * scale));
        const outH = Math.max(1, Math.round(natH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not process image in this browser.'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(img, 0, 0, outW, outH);

        try {
          resolve(canvas.toDataURL('image/jpeg', 0.9));
        } catch {
          reject(new Error('Could not encode profile photo.'));
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Renders the adjusted (zoomed, panned, rotated, filtered) square 256x256 JPEG profile picture
 * matching the live circular preview frame.
 */
export function renderAdjustedProfilePhoto(
  rawSourceDataUrl: string,
  adjustments: ProfilePictureAdjustments
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('Could not load source image for cropping.'));
    img.onload = () => {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable.'));
        return;
      }

      const natW = img.naturalWidth || img.width;
      const natH = img.naturalHeight || img.height;
      // Cover-fit base dimensions so at zoom=1 the shorter side fills the square cleanly
      const coverScale = Math.max(size / natW, size / natH);
      const drawW = natW * coverScale;
      const drawH = natH * coverScale;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);

      ctx.save();
      const filterStr = buildCssFilterString(adjustments.filter, adjustments.brightness);
      if (filterStr && filterStr !== 'none' && 'filter' in ctx) {
        ctx.filter = filterStr;
      }

      // Apply center pivot, user pan (scaled relative to output size), rotation, and zoom
      const tx = (adjustments.offsetX / 100) * (size * 0.5);
      const ty = (adjustments.offsetY / 100) * (size * 0.5);
      ctx.translate(size / 2 + tx, size / 2 + ty);
      ctx.rotate((adjustments.rotation * Math.PI) / 180);
      ctx.scale(adjustments.zoom, adjustments.zoom);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      try {
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } catch {
        reject(new Error('Could not export adjusted profile photo.'));
      }
    };
    img.src = rawSourceDataUrl;
  });
}

export async function processProfilePhotoFile(file: File): Promise<{
  rawUrl: string;
  croppedUrl: string;
}> {
  const rawUrl = await prepareRawProfilePhotoFile(file);
  const croppedUrl = await renderAdjustedProfilePhoto(rawUrl, DEFAULT_PFP_ADJUSTMENTS);
  return { rawUrl, croppedUrl };
}
