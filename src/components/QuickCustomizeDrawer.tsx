import React, { useEffect } from 'react';
import {
  Check,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACCENT_THEMES,
  BACKGROUND_PATTERNS,
  CANVAS_THEMES,
  DEFAULT_CUSTOMIZATION,
  FONT_STYLES,
  SURFACE_STYLES,
  TEXT_SCALES,
  THEME_BUNDLE_PRESETS,
  type UserCustomization,
} from '../lib/customization';

type QuickCustomizeDrawerProps = {
  open: boolean;
  onClose: () => void;
  customization: UserCustomization;
  onUpdateCustomization: (patch: Partial<UserCustomization>) => void;
  onOpenFullStudio: () => void;
};

export function QuickCustomizeDrawer({
  open,
  onClose,
  customization,
  onUpdateCustomization,
  onOpenFullStudio,
}: QuickCustomizeDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Webpage Customizer"
    >
      <div
        className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl theme-accent-soft border flex items-center justify-center shrink-0">
              <Palette className="w-4.5 h-4.5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                Customize Webpage
              </h2>
              <p className="text-xs text-slate-500">
                Live preview updates across every page
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors"
            aria-label="Close customizer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* 1-Click Theme Bundles */}
          <section>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 theme-accent-text" />
              1-Click Mood Presets
            </p>
            <div className="grid grid-cols-2 gap-2">
              {THEME_BUNDLE_PRESETS.map((preset) => {
                const isActive =
                  customization.accentTheme === preset.patch.accentTheme &&
                  customization.canvasTheme === preset.patch.canvasTheme &&
                  customization.fontStyle === preset.patch.fontStyle &&
                  customization.surfaceStyle === preset.patch.surfaceStyle;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onUpdateCustomization(preset.patch)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'theme-accent-soft shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {preset.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border border-slate-300/80"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      {isActive && <Check className="w-3.5 h-3.5 theme-accent-text" />}
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 mt-1.5">{preset.label}</p>
                    <p className="text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-1">
                      {preset.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Accent Color */}
          <section>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Accent Color
            </p>
            <div className="grid grid-cols-4 gap-2">
              {ACCENT_THEMES.map((accent) => {
                const active = customization.accentTheme === accent.id;
                return (
                  <button
                    key={accent.id}
                    type="button"
                    onClick={() => onUpdateCustomization({ accentTheme: accent.id })}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'border-slate-900 bg-slate-50 shadow-2xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white shadow-2xs"
                      style={{ backgroundColor: accent.swatch }}
                    >
                      {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 truncate max-w-full">
                      {accent.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Page Canvas */}
          <section>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Page Background
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CANVAS_THEMES.map((canvas) => {
                const active = customization.canvasTheme === canvas.id;
                return (
                  <button
                    key={canvas.id}
                    type="button"
                    onClick={() => onUpdateCustomization({ canvasTheme: canvas.id })}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'theme-accent-soft'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-md border border-slate-300 shrink-0"
                      style={{ backgroundColor: canvas.bgHex }}
                    />
                    <span className="text-xs font-bold text-slate-800 truncate">{canvas.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Background Texture */}
          <section>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Paper Texture
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BACKGROUND_PATTERNS.map((pattern) => {
                const active = customization.backgroundPattern === pattern.id;
                return (
                  <button
                    key={pattern.id}
                    type="button"
                    onClick={() => onUpdateCustomization({ backgroundPattern: pattern.id })}
                    className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'theme-accent-soft font-bold'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{pattern.label}</p>
                    <p className="text-[11px] text-slate-500">{pattern.description}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Font Pairing */}
          <section>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Heading Font
            </p>
            <div className="grid grid-cols-3 gap-2">
              {FONT_STYLES.map((font) => {
                const active = customization.fontStyle === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => onUpdateCustomization({ fontStyle: font.id })}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? 'theme-accent-soft'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p
                      className="text-lg font-extrabold text-slate-900 leading-none"
                      style={{ fontFamily: font.displayStack }}
                    >
                      {font.sample}
                    </p>
                    <p className="text-[11px] font-bold text-slate-700 mt-1.5 truncate">
                      {font.label.split(' ')[0]}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Surface Style & Text Size */}
          <section className="grid grid-cols-1 gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                Card &amp; Button Style
              </p>
              <div className="grid grid-cols-3 gap-2">
                {SURFACE_STYLES.map((surf) => {
                  const active = customization.surfaceStyle === surf.id;
                  return (
                    <button
                      key={surf.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ surfaceStyle: surf.id })}
                      className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'theme-accent-bg border-transparent'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {surf.label.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                Text Size
              </p>
              <div className="grid grid-cols-3 gap-2">
                {TEXT_SCALES.map((scale) => {
                  const active = customization.textScale === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ textScale: scale.id })}
                      className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'theme-accent-bg border-transparent'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() =>
              onUpdateCustomization({
                accentTheme: DEFAULT_CUSTOMIZATION.accentTheme,
                canvasTheme: DEFAULT_CUSTOMIZATION.canvasTheme,
                backgroundPattern: DEFAULT_CUSTOMIZATION.backgroundPattern,
                fontStyle: DEFAULT_CUSTOMIZATION.fontStyle,
                surfaceStyle: DEFAULT_CUSTOMIZATION.surfaceStyle,
                textScale: DEFAULT_CUSTOMIZATION.textScale,
              })
            }
            className="dojo-btn-soft px-3 py-2 text-xs whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset look
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullStudio();
            }}
            className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Full Profile &amp; Layout Studio
          </button>
        </div>
      </div>
    </div>
  );
}
