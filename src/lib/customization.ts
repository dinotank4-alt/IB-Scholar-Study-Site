export type AvatarIconId =
  | 'initials'
  | 'star'
  | 'book'
  | 'flask'
  | 'globe'
  | 'sprout'
  | 'moon'
  | 'crown'
  | 'compass'
  | 'palette'
  | 'rocket'
  | 'crystal';

export type AvatarColorId =
  | 'indigo'
  | 'rose'
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'violet'
  | 'teal'
  | 'slate';

export type BannerThemeId =
  | 'aurora'
  | 'matcha'
  | 'sakura'
  | 'ocean'
  | 'amber'
  | 'lavender'
  | 'midnight'
  | 'pixel-sky';

export type AccentThemeId =
  | 'indigo'
  | 'rose'
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'violet'
  | 'teal'
  | 'slate';

export type CanvasThemeId =
  | 'cloud'
  | 'warm-paper'
  | 'soft-sage'
  | 'blush-cream'
  | 'lavender-mist'
  | 'pure-white';

export type BackgroundPatternId = 'none' | 'dots' | 'grid' | 'pixel-grid';

export type FontStyleId = 'modern' | 'editorial' | 'pixel';

export type SurfaceStyleId = 'rounded' | 'crisp' | 'pixel';

export type TextScaleId = 'compact' | 'standard' | 'comfortable';

export type UserCustomization = {
  avatarIcon: AvatarIconId;
  avatarColor: AvatarColorId;
  bannerTheme: BannerThemeId;
  scholarTag: string;
  studyMotto: string;
  workspaceTitle: string;
  accentTheme: AccentThemeId;
  canvasTheme: CanvasThemeId;
  backgroundPattern: BackgroundPatternId;
  fontStyle: FontStyleId;
  surfaceStyle: SurfaceStyleId;
  textScale: TextScaleId;
  compactSidebar: boolean;
  showProgressStrip: boolean;
  showStudyTools: boolean;
  showUploadBanner: boolean;
  showUpNext: boolean;
  showDailyQuests: boolean;
};

export const DEFAULT_CUSTOMIZATION: UserCustomization = {
  avatarIcon: 'initials',
  avatarColor: 'indigo',
  bannerTheme: 'aurora',
  scholarTag: '',
  studyMotto: '',
  workspaceTitle: '',
  accentTheme: 'indigo',
  canvasTheme: 'cloud',
  backgroundPattern: 'none',
  fontStyle: 'modern',
  surfaceStyle: 'rounded',
  textScale: 'standard',
  compactSidebar: false,
  showProgressStrip: true,
  showStudyTools: true,
  showUploadBanner: true,
  showUpNext: true,
  showDailyQuests: true,
};

export const AVATAR_ICON_OPTIONS: { id: AvatarIconId; label: string }[] = [
  { id: 'initials', label: 'Initials' },
  { id: 'star', label: 'Pixel Star' },
  { id: 'book', label: 'Open Book' },
  { id: 'flask', label: 'Lab Flask' },
  { id: 'globe', label: 'World Globe' },
  { id: 'sprout', label: 'Leaf Sprout' },
  { id: 'moon', label: 'Crescent Moon' },
  { id: 'crown', label: 'Scholar Crown' },
  { id: 'compass', label: 'Compass' },
  { id: 'palette', label: 'Art Palette' },
  { id: 'rocket', label: 'Rocket' },
  { id: 'crystal', label: 'Prism Gem' },
];

export type AccentPaletteSpec = {
  id: AccentThemeId;
  label: string;
  swatch: string;
  a50: string;
  a100: string;
  a200: string;
  a300: string;
  a500: string;
  a600: string;
  a700: string;
  a800: string;
  btnShadow: string;
};

export const ACCENT_THEMES: AccentPaletteSpec[] = [
  {
    id: 'indigo',
    label: 'Royal Indigo',
    swatch: '#4F46E5',
    a50: '#EEF2FF',
    a100: '#E0E7FF',
    a200: '#C7D2FE',
    a300: '#A5B4FC',
    a500: '#6366F1',
    a600: '#4F46E5',
    a700: '#4338CA',
    a800: '#3730A3',
    btnShadow: 'rgba(79, 70, 229, 0.22)',
  },
  {
    id: 'rose',
    label: 'Sakura Rose',
    swatch: '#E11D48',
    a50: '#FFF1F2',
    a100: '#FFE4E6',
    a200: '#FECDD3',
    a300: '#FDA4AF',
    a500: '#F43F5E',
    a600: '#E11D48',
    a700: '#BE123C',
    a800: '#9F1239',
    btnShadow: 'rgba(225, 29, 72, 0.22)',
  },
  {
    id: 'emerald',
    label: 'Matcha Sage',
    swatch: '#059669',
    a50: '#ECFDF5',
    a100: '#D1FAE5',
    a200: '#A7F3D0',
    a300: '#6EE7B7',
    a500: '#10B981',
    a600: '#059669',
    a700: '#047857',
    a800: '#065F46',
    btnShadow: 'rgba(5, 150, 105, 0.22)',
  },
  {
    id: 'sky',
    label: 'Ocean Sky',
    swatch: '#0284C7',
    a50: '#F0F9FF',
    a100: '#E0F2FE',
    a200: '#BAE6FD',
    a300: '#7DD3FC',
    a500: '#0EA5E9',
    a600: '#0284C7',
    a700: '#0369A1',
    a800: '#075985',
    btnShadow: 'rgba(2, 132, 199, 0.22)',
  },
  {
    id: 'amber',
    label: 'Warm Honey',
    swatch: '#D97706',
    a50: '#FFFBEB',
    a100: '#FEF3C7',
    a200: '#FDE68A',
    a300: '#FCD34D',
    a500: '#F59E0B',
    a600: '#D97706',
    a700: '#B45309',
    a800: '#92400E',
    btnShadow: 'rgba(217, 119, 6, 0.22)',
  },
  {
    id: 'violet',
    label: 'Wisteria',
    swatch: '#7C3AED',
    a50: '#F5F3FF',
    a100: '#EDE9FE',
    a200: '#DDD6FE',
    a300: '#C4B5FD',
    a500: '#8B5CF6',
    a600: '#7C3AED',
    a700: '#6D28D9',
    a800: '#5B21B6',
    btnShadow: 'rgba(124, 58, 237, 0.22)',
  },
  {
    id: 'teal',
    label: 'Mint Teal',
    swatch: '#0D9488',
    a50: '#F0FDFA',
    a100: '#CCFBF1',
    a200: '#99F6E4',
    a300: '#5EEAD4',
    a500: '#14B8A6',
    a600: '#0D9488',
    a700: '#0F766E',
    a800: '#115E59',
    btnShadow: 'rgba(13, 148, 136, 0.22)',
  },
  {
    id: 'slate',
    label: 'Ink Slate',
    swatch: '#1E293B',
    a50: '#F8FAFC',
    a100: '#F1F5F9',
    a200: '#E2E8F0',
    a300: '#CBD5E1',
    a500: '#475569',
    a600: '#1E293B',
    a700: '#0F172A',
    a800: '#020617',
    btnShadow: 'rgba(15, 23, 42, 0.20)',
  },
];

export const AVATAR_COLORS: {
  id: AvatarColorId;
  label: string;
  bgClass: string;
  ringClass: string;
  swatch: string;
}[] = [
  { id: 'indigo', label: 'Indigo', bgClass: 'from-indigo-500 to-violet-600', ringClass: 'ring-indigo-200', swatch: '#4F46E5' },
  { id: 'rose', label: 'Sakura', bgClass: 'from-rose-400 to-pink-600', ringClass: 'ring-rose-200', swatch: '#E11D48' },
  { id: 'emerald', label: 'Matcha', bgClass: 'from-emerald-400 to-teal-600', ringClass: 'ring-emerald-200', swatch: '#059669' },
  { id: 'sky', label: 'Sky', bgClass: 'from-sky-400 to-blue-600', ringClass: 'ring-sky-200', swatch: '#0284C7' },
  { id: 'amber', label: 'Honey', bgClass: 'from-amber-400 to-orange-500', ringClass: 'ring-amber-200', swatch: '#D97706' },
  { id: 'violet', label: 'Wisteria', bgClass: 'from-violet-500 to-purple-600', ringClass: 'ring-violet-200', swatch: '#7C3AED' },
  { id: 'teal', label: 'Mint', bgClass: 'from-teal-400 to-cyan-600', ringClass: 'ring-teal-200', swatch: '#0D9488' },
  { id: 'slate', label: 'Graphite', bgClass: 'from-slate-700 to-slate-900', ringClass: 'ring-slate-300', swatch: '#1E293B' },
];

export type BannerThemeSpec = {
  id: BannerThemeId;
  label: string;
  gradientClass: string;
  isDark: boolean;
  subtleHeroClass: string;
  previewStyle: string;
};

export const BANNER_THEMES: BannerThemeSpec[] = [
  {
    id: 'aurora',
    label: 'Classic Aurora',
    gradientClass: 'from-indigo-600 via-violet-600 to-sky-500',
    isDark: true,
    subtleHeroClass: 'from-indigo-50/90 via-white to-sky-50/80 border-indigo-200/80',
    previewStyle: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 55%, #0EA5E9 100%)',
  },
  {
    id: 'matcha',
    label: 'Matcha Meadow',
    gradientClass: 'from-emerald-600 via-teal-500 to-lime-500',
    isDark: true,
    subtleHeroClass: 'from-emerald-50/90 via-white to-teal-50/75 border-emerald-200/80',
    previewStyle: 'linear-gradient(135deg, #059669 0%, #14B8A6 55%, #84CC16 100%)',
  },
  {
    id: 'sakura',
    label: 'Sakura Dusk',
    gradientClass: 'from-rose-500 via-pink-500 to-amber-400',
    isDark: true,
    subtleHeroClass: 'from-rose-50/90 via-white to-amber-50/70 border-rose-200/80',
    previewStyle: 'linear-gradient(135deg, #F43F5E 0%, #EC4899 55%, #FBBF24 100%)',
  },
  {
    id: 'ocean',
    label: 'Ocean Slate',
    gradientClass: 'from-sky-600 via-blue-600 to-indigo-700',
    isDark: true,
    subtleHeroClass: 'from-sky-50/90 via-white to-blue-50/80 border-sky-200/80',
    previewStyle: 'linear-gradient(135deg, #0284C7 0%, #2563EB 55%, #4338CA 100%)',
  },
  {
    id: 'amber',
    label: 'Amber Library',
    gradientClass: 'from-amber-600 via-orange-500 to-rose-500',
    isDark: true,
    subtleHeroClass: 'from-amber-50/90 via-white to-orange-50/70 border-amber-200/80',
    previewStyle: 'linear-gradient(135deg, #D97706 0%, #F97316 55%, #F43F5E 100%)',
  },
  {
    id: 'lavender',
    label: 'Lavender Mist',
    gradientClass: 'from-violet-600 via-purple-500 to-fuchsia-500',
    isDark: true,
    subtleHeroClass: 'from-violet-50/90 via-white to-fuchsia-50/70 border-violet-200/80',
    previewStyle: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 55%, #D946EF 100%)',
  },
  {
    id: 'midnight',
    label: 'Midnight Ink',
    gradientClass: 'from-slate-900 via-slate-800 to-indigo-950',
    isDark: true,
    subtleHeroClass: 'from-slate-100/90 via-white to-slate-50/90 border-slate-300/80',
    previewStyle: 'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #1E1B4B 100%)',
  },
  {
    id: 'pixel-sky',
    label: 'Pixel Arcade',
    gradientClass: 'from-cyan-500 via-indigo-500 to-fuchsia-500',
    isDark: true,
    subtleHeroClass: 'from-cyan-50/90 via-white to-fuchsia-50/75 border-cyan-200/80',
    previewStyle: 'linear-gradient(135deg, #06B6D4 0%, #6366F1 50%, #D946EF 100%)',
  },
];

export const CANVAS_THEMES: {
  id: CanvasThemeId;
  label: string;
  description: string;
  bgHex: string;
  surfaceHex: string;
  sidebarHex: string;
  borderHex: string;
}[] = [
  {
    id: 'cloud',
    label: 'Crisp Cloud',
    description: 'Clean cool slate studio',
    bgHex: '#F6F8FC',
    surfaceHex: '#FFFFFF',
    sidebarHex: '#FFFFFF',
    borderHex: '#E2E8F0',
  },
  {
    id: 'warm-paper',
    label: 'Warm Paper',
    description: 'Soft cream notebook feel',
    bgHex: '#FAF7F0',
    surfaceHex: '#FFFDF9',
    sidebarHex: '#FFFDF8',
    borderHex: '#E8E0D2',
  },
  {
    id: 'soft-sage',
    label: 'Soft Matcha',
    description: 'Calm botanical study desk',
    bgHex: '#F3F8F5',
    surfaceHex: '#FFFFFF',
    sidebarHex: '#FBFDFC',
    borderHex: '#DAE7DF',
  },
  {
    id: 'blush-cream',
    label: 'Blush Cream',
    description: 'Gentle sakura warmth',
    bgHex: '#FCF5F7',
    surfaceHex: '#FFFFFF',
    sidebarHex: '#FFFCFD',
    borderHex: '#F1DCE2',
  },
  {
    id: 'lavender-mist',
    label: 'Lavender Fog',
    description: 'Airy wisteria workspace',
    bgHex: '#F6F4FC',
    surfaceHex: '#FFFFFF',
    sidebarHex: '#FDFCFF',
    borderHex: '#E3DDF2',
  },
  {
    id: 'pure-white',
    label: 'Gallery White',
    description: 'High-clarity minimalist canvas',
    bgHex: '#FFFFFF',
    surfaceHex: '#FFFFFF',
    sidebarHex: '#FAFBFC',
    borderHex: '#E5E7EB',
  },
];

export const BACKGROUND_PATTERNS: {
  id: BackgroundPatternId;
  label: string;
  description: string;
}[] = [
  { id: 'none', label: 'Clean', description: 'Solid calm surface' },
  { id: 'dots', label: 'Dot Grid', description: 'Subtle bullet-journal dots' },
  { id: 'grid', label: 'Graph Paper', description: 'Fine academic quad ruling' },
  { id: 'pixel-grid', label: 'Pixel Tile', description: 'Crisp subtle pixel weave' },
];

export const FONT_STYLES: {
  id: FontStyleId;
  label: string;
  sample: string;
  description: string;
  displayStack: string;
  bodyStack: string;
}[] = [
  {
    id: 'modern',
    label: 'Modern Scholar',
    sample: 'Aa',
    description: 'Outfit headings + Plus Jakarta Sans',
    displayStack: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
    bodyStack: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'editorial',
    label: 'Academic Serif',
    sample: 'Aa',
    description: 'Fraunces literary headings + crisp sans',
    displayStack: "'Fraunces', Georgia, serif",
    bodyStack: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'pixel',
    label: 'Pixel Cute',
    sample: 'Aa',
    description: 'Silkscreen pixel headers + readable body',
    displayStack: "'Silkscreen', 'Outfit', monospace",
    bodyStack: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  },
];

export const SURFACE_STYLES: {
  id: SurfaceStyleId;
  label: string;
  description: string;
}[] = [
  { id: 'rounded', label: 'Soft Rounded', description: 'Smooth cards & gentle shadows' },
  { id: 'crisp', label: 'Editorial Crisp', description: 'Tight corners & hairline borders' },
  { id: 'pixel', label: 'Pixel Retro', description: 'Crisp 2px borders & retro offset' },
];

export const TEXT_SCALES: {
  id: TextScaleId;
  label: string;
  pct: string;
  rootPx: string;
}[] = [
  { id: 'compact', label: 'Compact', pct: '95%', rootPx: '15.2px' },
  { id: 'standard', label: 'Standard', pct: '100%', rootPx: '16px' },
  { id: 'comfortable', label: 'Comfortable', pct: '108%', rootPx: '17.2px' },
];

export const SCHOLAR_TAG_SUGGESTIONS = [
  'STEM HL Scholar',
  'Future Med Student',
  'Bilingual Diploma',
  'Humanities Specialist',
  '42+ Target Squad',
  'TOK & EE Explorer',
];

export type ThemeBundlePreset = {
  id: string;
  label: string;
  tagline: string;
  swatches: [string, string, string];
  patch: Partial<UserCustomization>;
};

export const THEME_BUNDLE_PRESETS: ThemeBundlePreset[] = [
  {
    id: 'classic-ib',
    label: 'Classic Scholar',
    tagline: 'Royal indigo on crisp cloud',
    swatches: ['#4F46E5', '#F6F8FC', '#E0E7FF'],
    patch: {
      accentTheme: 'indigo',
      canvasTheme: 'cloud',
      backgroundPattern: 'none',
      fontStyle: 'modern',
      surfaceStyle: 'rounded',
      bannerTheme: 'aurora',
    },
  },
  {
    id: 'cozy-library',
    label: 'Cozy Library',
    tagline: 'Warm paper, serif headers & honey',
    swatches: ['#D97706', '#FAF7F0', '#FEF3C7'],
    patch: {
      accentTheme: 'amber',
      canvasTheme: 'warm-paper',
      backgroundPattern: 'dots',
      fontStyle: 'editorial',
      surfaceStyle: 'crisp',
      bannerTheme: 'amber',
    },
  },
  {
    id: 'matcha-desk',
    label: 'Matcha Focus',
    tagline: 'Calm sage with quad graph paper',
    swatches: ['#059669', '#F3F8F5', '#D1FAE5'],
    patch: {
      accentTheme: 'emerald',
      canvasTheme: 'soft-sage',
      backgroundPattern: 'grid',
      fontStyle: 'modern',
      surfaceStyle: 'rounded',
      bannerTheme: 'matcha',
    },
  },
  {
    id: 'pixel-kawaii',
    label: 'Pixel Desk',
    tagline: 'Sakura pink, pixel headers & retro frames',
    swatches: ['#E11D48', '#FCF5F7', '#FFE4E6'],
    patch: {
      accentTheme: 'rose',
      canvasTheme: 'blush-cream',
      backgroundPattern: 'pixel-grid',
      fontStyle: 'pixel',
      surfaceStyle: 'pixel',
      bannerTheme: 'sakura',
    },
  },
  {
    id: 'wisteria-dream',
    label: 'Wisteria Study',
    tagline: 'Soft lavender fog & dotted journal',
    swatches: ['#7C3AED', '#F6F4FC', '#EDE9FE'],
    patch: {
      accentTheme: 'violet',
      canvasTheme: 'lavender-mist',
      backgroundPattern: 'dots',
      fontStyle: 'modern',
      surfaceStyle: 'rounded',
      bannerTheme: 'lavender',
    },
  },
  {
    id: 'minimal-ink',
    label: 'Minimal Ink',
    tagline: 'Monochrome editorial clarity',
    swatches: ['#1E293B', '#FFFFFF', '#F1F5F9'],
    patch: {
      accentTheme: 'slate',
      canvasTheme: 'pure-white',
      backgroundPattern: 'none',
      fontStyle: 'editorial',
      surfaceStyle: 'crisp',
      bannerTheme: 'midnight',
    },
  },
];

const VALID_AVATAR_ICONS = new Set<string>(AVATAR_ICON_OPTIONS.map((o) => o.id));
const VALID_AVATAR_COLORS = new Set<string>(AVATAR_COLORS.map((o) => o.id));
const VALID_BANNERS = new Set<string>(BANNER_THEMES.map((o) => o.id));
const VALID_ACCENTS = new Set<string>(ACCENT_THEMES.map((o) => o.id));
const VALID_CANVASES = new Set<string>(CANVAS_THEMES.map((o) => o.id));
const VALID_PATTERNS = new Set<string>(BACKGROUND_PATTERNS.map((o) => o.id));
const VALID_FONTS = new Set<string>(FONT_STYLES.map((o) => o.id));
const VALID_SURFACES = new Set<string>(SURFACE_STYLES.map((o) => o.id));
const VALID_SCALES = new Set<string>(TEXT_SCALES.map((o) => o.id));

export function sanitizeCustomization(raw: unknown): UserCustomization {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_CUSTOMIZATION };
  }
  const obj = raw as Record<string, unknown>;
  const cleanStr = (val: unknown, maxLen: number): string =>
    typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
  const cleanBool = (val: unknown, fallback: boolean): boolean =>
    typeof val === 'boolean' ? val : fallback;

  return {
    avatarIcon: VALID_AVATAR_ICONS.has(String(obj.avatarIcon))
      ? (obj.avatarIcon as AvatarIconId)
      : DEFAULT_CUSTOMIZATION.avatarIcon,
    avatarColor: VALID_AVATAR_COLORS.has(String(obj.avatarColor))
      ? (obj.avatarColor as AvatarColorId)
      : DEFAULT_CUSTOMIZATION.avatarColor,
    bannerTheme: VALID_BANNERS.has(String(obj.bannerTheme))
      ? (obj.bannerTheme as BannerThemeId)
      : DEFAULT_CUSTOMIZATION.bannerTheme,
    scholarTag: cleanStr(obj.scholarTag, 40),
    studyMotto: cleanStr(obj.studyMotto, 120),
    workspaceTitle: cleanStr(obj.workspaceTitle, 32),
    accentTheme: VALID_ACCENTS.has(String(obj.accentTheme))
      ? (obj.accentTheme as AccentThemeId)
      : DEFAULT_CUSTOMIZATION.accentTheme,
    canvasTheme: VALID_CANVASES.has(String(obj.canvasTheme))
      ? (obj.canvasTheme as CanvasThemeId)
      : DEFAULT_CUSTOMIZATION.canvasTheme,
    backgroundPattern: VALID_PATTERNS.has(String(obj.backgroundPattern))
      ? (obj.backgroundPattern as BackgroundPatternId)
      : DEFAULT_CUSTOMIZATION.backgroundPattern,
    fontStyle: VALID_FONTS.has(String(obj.fontStyle))
      ? (obj.fontStyle as FontStyleId)
      : DEFAULT_CUSTOMIZATION.fontStyle,
    surfaceStyle: VALID_SURFACES.has(String(obj.surfaceStyle))
      ? (obj.surfaceStyle as SurfaceStyleId)
      : DEFAULT_CUSTOMIZATION.surfaceStyle,
    textScale: VALID_SCALES.has(String(obj.textScale))
      ? (obj.textScale as TextScaleId)
      : DEFAULT_CUSTOMIZATION.textScale,
    compactSidebar: cleanBool(obj.compactSidebar, DEFAULT_CUSTOMIZATION.compactSidebar),
    showProgressStrip: cleanBool(obj.showProgressStrip, DEFAULT_CUSTOMIZATION.showProgressStrip),
    showStudyTools: cleanBool(obj.showStudyTools, DEFAULT_CUSTOMIZATION.showStudyTools),
    showUploadBanner: cleanBool(obj.showUploadBanner, DEFAULT_CUSTOMIZATION.showUploadBanner),
    showUpNext: cleanBool(obj.showUpNext, DEFAULT_CUSTOMIZATION.showUpNext),
    showDailyQuests: cleanBool(obj.showDailyQuests, DEFAULT_CUSTOMIZATION.showDailyQuests),
  };
}

export function getAccentSpec(id: AccentThemeId): AccentPaletteSpec {
  return ACCENT_THEMES.find((t) => t.id === id) || ACCENT_THEMES[0];
}

export function getBannerSpec(id: BannerThemeId): BannerThemeSpec {
  return BANNER_THEMES.find((b) => b.id === id) || BANNER_THEMES[0];
}

export function getCanvasSpec(id: CanvasThemeId) {
  return CANVAS_THEMES.find((c) => c.id === id) || CANVAS_THEMES[0];
}

export function getFontSpec(id: FontStyleId) {
  return FONT_STYLES.find((f) => f.id === id) || FONT_STYLES[0];
}

export function getScaleSpec(id: TextScaleId) {
  return TEXT_SCALES.find((s) => s.id === id) || TEXT_SCALES[1];
}

const LOCAL_STORAGE_KEY = 'ib_scholar_customization_v1';

export function loadLocalCustomization(): UserCustomization {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CUSTOMIZATION };
    return sanitizeCustomization(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_CUSTOMIZATION };
  }
}

export function saveLocalCustomization(custom: UserCustomization): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitizeCustomization(custom)));
  } catch {
    // Ignore storage quota errors
  }
}

export function applyWebpageCustomizationToDom(custom: UserCustomization): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const accent = getAccentSpec(custom.accentTheme);
  const canvas = getCanvasSpec(custom.canvasTheme);
  const font = getFontSpec(custom.fontStyle);
  const scale = getScaleSpec(custom.textScale);

  root.dataset.accent = custom.accentTheme;
  root.dataset.canvas = custom.canvasTheme;
  root.dataset.pattern = custom.backgroundPattern;
  root.dataset.font = custom.fontStyle;
  root.dataset.surface = custom.surfaceStyle;
  root.dataset.scale = custom.textScale;

  root.style.setProperty('--accent-50', accent.a50);
  root.style.setProperty('--accent-100', accent.a100);
  root.style.setProperty('--accent-200', accent.a200);
  root.style.setProperty('--accent-300', accent.a300);
  root.style.setProperty('--accent-500', accent.a500);
  root.style.setProperty('--accent-600', accent.a600);
  root.style.setProperty('--accent-700', accent.a700);
  root.style.setProperty('--accent-800', accent.a800);
  root.style.setProperty('--accent-shadow', accent.btnShadow);

  root.style.setProperty('--page-bg', canvas.bgHex);
  root.style.setProperty('--surface-bg', canvas.surfaceHex);
  root.style.setProperty('--sidebar-bg', canvas.sidebarHex);
  root.style.setProperty('--surface-border', canvas.borderHex);

  root.style.setProperty('--font-display', font.displayStack);
  root.style.setProperty('--font-body', font.bodyStack);
  root.style.setProperty('--root-font-size', scale.rootPx);
}
