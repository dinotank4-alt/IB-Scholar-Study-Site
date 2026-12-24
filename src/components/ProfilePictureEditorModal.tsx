import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ImagePlus,
  Move,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Sun,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AVATAR_COLORS,
  AVATAR_ICON_OPTIONS,
  type UserCustomization,
} from '../lib/customization';
import {
  DEFAULT_PFP_ADJUSTMENTS,
  PFP_RING_OPTIONS,
  PHOTO_FILTER_OPTIONS,
  buildCssFilterString,
  prepareRawProfilePhotoFile,
  renderAdjustedProfilePhoto,
  type ProfilePhotoSource,
  type ProfilePictureAdjustments,
} from '../lib/profilePhoto';
import { ProfileAvatar } from './ProfileAvatar';

type ProfilePictureEditorModalProps = {
  open: boolean;
  onClose: () => void;
  displayName: string;
  customization: UserCustomization;
  rawPhotoUrl: string | null;
  googlePhotoUrl: string | null;
  photoSource: ProfilePhotoSource;
  adjustments: ProfilePictureAdjustments;
  onSaveAdjustedPhoto: (payload: {
    rawUrl: string;
    croppedUrl: string;
    adjustments: ProfilePictureAdjustments;
  }) => void;
  onSaveAvatarAdjustments: (payload: {
    adjustments: ProfilePictureAdjustments;
    avatarPatch?: Partial<UserCustomization>;
    source: ProfilePhotoSource;
  }) => void;
  onRemoveUploadedPhoto: () => void;
};

export function ProfilePictureEditorModal({
  open,
  onClose,
  displayName,
  customization,
  rawPhotoUrl,
  googlePhotoUrl,
  photoSource,
  adjustments,
  onSaveAdjustedPhoto,
  onSaveAvatarAdjustments,
  onRemoveUploadedPhoto,
}: ProfilePictureEditorModalProps) {
  const [mode, setMode] = useState<'photo' | 'avatar'>(
    photoSource === 'uploaded' && rawPhotoUrl ? 'photo' : 'avatar'
  );
  const [draftRawUrl, setDraftRawUrl] = useState<string | null>(rawPhotoUrl);
  const [draftAdj, setDraftAdj] = useState<ProfilePictureAdjustments>(adjustments);
  const [draftIcon, setDraftIcon] = useState(customization.avatarIcon);
  const [draftColor, setDraftColor] = useState(customization.avatarColor);
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const dragStartRef = useRef<{
    x: number;
    y: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setDraftRawUrl(rawPhotoUrl);
    setDraftAdj(adjustments);
    setDraftIcon(customization.avatarIcon);
    setDraftColor(customization.avatarColor);
    setMode(photoSource === 'uploaded' && rawPhotoUrl ? 'photo' : 'avatar');
    setErrorMsg(null);
  }, [open, rawPhotoUrl, adjustments, customization.avatarIcon, customization.avatarColor, photoSource]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleUploadNewFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    try {
      const prepared = await prepareRawProfilePhotoFile(file);
      setDraftRawUrl(prepared);
      setDraftAdj((prev) => ({
        ...prev,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        brightness: 100,
        filter: 'none',
      }));
      setMode('photo');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not load selected image.');
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startOffsetX: mode === 'photo' ? draftAdj.offsetX : draftAdj.avatarOffsetX,
      startOffsetY: mode === 'photo' ? draftAdj.offsetY : draftAdj.avatarOffsetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (mode === 'photo') {
      const nextX = Math.max(-100, Math.min(100, dragStartRef.current.startOffsetX + dx * 0.85));
      const nextY = Math.max(-100, Math.min(100, dragStartRef.current.startOffsetY + dy * 0.85));
      setDraftAdj((prev) => ({ ...prev, offsetX: Math.round(nextX), offsetY: Math.round(nextY) }));
    } else {
      const nextX = Math.max(-20, Math.min(20, dragStartRef.current.startOffsetX + dx * 0.2));
      const nextY = Math.max(-20, Math.min(20, dragStartRef.current.startOffsetY + dy * 0.2));
      setDraftAdj((prev) => ({
        ...prev,
        avatarOffsetX: Math.round(nextX),
        avatarOffsetY: Math.round(nextY),
      }));
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (mode === 'photo') {
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setDraftAdj((prev) => ({
        ...prev,
        zoom: Number(Math.max(1, Math.min(3, prev.zoom + delta)).toFixed(2)),
      }));
    } else {
      const delta = e.deltaY < 0 ? 0.05 : -0.05;
      setDraftAdj((prev) => ({
        ...prev,
        avatarScale: Number(Math.max(0.75, Math.min(1.35, prev.avatarScale + delta)).toFixed(2)),
      }));
    }
  };

  const handleApply = async () => {
    setErrorMsg(null);
    if (mode === 'photo' && draftRawUrl) {
      setSaving(true);
      try {
        const croppedUrl = await renderAdjustedProfilePhoto(draftRawUrl, draftAdj);
        onSaveAdjustedPhoto({
          rawUrl: draftRawUrl,
          croppedUrl,
          adjustments: draftAdj,
        });
        onClose();
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Could not save adjusted photo.');
      } finally {
        setSaving(false);
      }
      return;
    }

    onSaveAvatarAdjustments({
      adjustments: draftAdj,
      avatarPatch: { avatarIcon: draftIcon, avatarColor: draftColor },
      source: 'avatar',
    });
    onClose();
  };

  const ringClass =
    PFP_RING_OPTIONS.find((r) => r.id === draftAdj.ringStyle)?.ringClass || '';
  const liveFilter = buildCssFilterString(draftAdj.filter, draftAdj.brightness);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Adjust Profile Picture"
    >
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => void handleUploadNewFile(e)}
        className="hidden"
        aria-label="Choose profile photo file"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl theme-accent-soft border flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                Adjust Profile Picture
              </h2>
              <p className="text-xs text-slate-500">
                Drag inside the preview to reposition, zoom, rotate, or style your frame.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile picture editor"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-6 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="dojo-segmented">
            <button
              type="button"
              onClick={() => setMode('photo')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                mode === 'photo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Uploaded Photo
            </button>
            <button
              type="button"
              onClick={() => setMode('avatar')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                mode === 'avatar'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Avatar Badge
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5 theme-accent-text" />
              {draftRawUrl ? 'Replace Photo' : 'Upload Photo'}
            </button>
            {googlePhotoUrl && (
              <button
                type="button"
                onClick={() => {
                  onSaveAvatarAdjustments({
                    adjustments: draftAdj,
                    source: 'google',
                  });
                  onClose();
                }}
                className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
              >
                Use Google Photo
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {errorMsg && (
            <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive Circular Preview Stage */}
            <div className="md:col-span-5 flex flex-col items-center">
              {mode === 'photo' ? (
                draftRawUrl ? (
                  <div
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onWheel={handleWheelZoom}
                    className={`relative w-56 h-56 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-inner select-none touch-none ${ringClass} ${
                      isDragging ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                  >
                    <img
                      src={draftRawUrl}
                      alt="Profile picture crop preview"
                      draggable={false}
                      className="w-full h-full object-cover pointer-events-none select-none"
                      style={{
                        transform: `translate(${draftAdj.offsetX * 0.5}%, ${draftAdj.offsetY * 0.5}%) rotate(${draftAdj.rotation}deg) scale(${draftAdj.zoom})`,
                        filter: liveFilter,
                      }}
                    />
                    {/* Subtle alignment guide crosshairs while dragging */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity ${
                        isDragging ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <div className="absolute inset-y-0 left-1/2 w-px bg-white/75" />
                      <div className="absolute inset-x-0 top-1/2 h-px bg-white/75" />
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-56 h-56 rounded-full border-2 border-dashed border-slate-300 hover:border-slate-500 bg-slate-50 flex flex-col items-center justify-center gap-2 text-slate-600 cursor-pointer transition-colors"
                  >
                    <ImagePlus className="w-7 h-7 theme-accent-text" />
                    <span className="text-xs font-bold text-slate-800">Upload a Photo</span>
                    <span className="text-[11px] text-slate-500">PNG, JPG, or WebP</span>
                  </button>
                )
              ) : (
                <div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onWheel={handleWheelZoom}
                  className={`relative w-56 h-56 rounded-full select-none touch-none flex items-center justify-center ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  <ProfileAvatar
                    icon={draftIcon}
                    color={draftColor}
                    displayName={displayName}
                    adjustments={draftAdj}
                    shape="circle"
                    size="xl"
                    className="!w-56 !h-56"
                  />
                </div>
              )}

              <p className="mt-3 text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1.5">
                <Move className="w-3.5 h-3.5" />
                Drag preview to reposition · Scroll to zoom
              </p>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDraftAdj((prev) => ({
                      ...prev,
                      ...(mode === 'photo'
                        ? { zoom: 1, offsetX: 0, offsetY: 0, rotation: 0, brightness: 100, filter: 'none' }
                        : { avatarScale: 1, avatarOffsetX: 0, avatarOffsetY: 0 }),
                    }))
                  }
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset position
                </button>
                {mode === 'photo' && draftRawUrl && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveUploadedPhoto();
                        setDraftRawUrl(null);
                        setMode('avatar');
                      }}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Right: Adjustment Controls */}
            <div className="md:col-span-7 space-y-4">
              {mode === 'photo' ? (
                <>
                  {/* Zoom */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-700">Zoom</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {Math.round(draftAdj.zoom * 100)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setDraftAdj((p) => ({
                            ...p,
                            zoom: Number(Math.max(1, p.zoom - 0.15).toFixed(2)),
                          }))
                        }
                        aria-label="Zoom out"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.02}
                        value={draftAdj.zoom}
                        onChange={(e) =>
                          setDraftAdj((p) => ({ ...p, zoom: Number(e.target.value) }))
                        }
                        className="flex-1 cursor-pointer"
                        style={{ accentColor: 'var(--accent-600)' }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraftAdj((p) => ({
                            ...p,
                            zoom: Number(Math.min(3, p.zoom + 0.15).toFixed(2)),
                          }))
                        }
                        aria-label="Zoom in"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Rotate */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-700">Rotate</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {draftAdj.rotation}°
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setDraftAdj((p) => ({
                            ...p,
                            rotation: ((p.rotation - 90 + 180 + 360) % 360) - 180,
                          }))
                        }
                        aria-label="Rotate left 90 degrees"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={1}
                        value={draftAdj.rotation}
                        onChange={(e) =>
                          setDraftAdj((p) => ({ ...p, rotation: Number(e.target.value) }))
                        }
                        className="flex-1 cursor-pointer"
                        style={{ accentColor: 'var(--accent-600)' }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraftAdj((p) => ({
                            ...p,
                            rotation: ((p.rotation + 90 + 180 + 360) % 360) - 180,
                          }))
                        }
                        aria-label="Rotate right 90 degrees"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Brightness */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-700 inline-flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        Brightness
                      </span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {draftAdj.brightness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={80}
                      max={125}
                      step={1}
                      value={draftAdj.brightness}
                      onChange={(e) =>
                        setDraftAdj((p) => ({ ...p, brightness: Number(e.target.value) }))
                      }
                      className="w-full cursor-pointer"
                      style={{ accentColor: 'var(--accent-600)' }}
                    />
                  </div>

                  {/* Tone Filters */}
                  <div>
                    <p className="text-xs font-bold text-slate-700 mb-2">Photo Tone</p>
                    <div className="grid grid-cols-5 gap-1.5">
                      {PHOTO_FILTER_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDraftAdj((p) => ({ ...p, filter: opt.id }))}
                          className={`px-2 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                            draftAdj.filter === opt.id
                              ? 'theme-accent-bg border-transparent'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Avatar Icon Picker */}
                  <div>
                    <p className="text-xs font-bold text-slate-700 mb-2">Avatar Badge</p>
                    <div className="grid grid-cols-6 gap-1.5">
                      {AVATAR_ICON_OPTIONS.map((opt) => {
                        const active = draftIcon === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            title={opt.label}
                            onClick={() => setDraftIcon(opt.id)}
                            className={`p-1.5 rounded-xl border flex items-center justify-center cursor-pointer transition-all ${
                              active
                                ? 'border-slate-900 bg-slate-100 scale-105'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <ProfileAvatar
                              icon={opt.id}
                              color={draftColor}
                              displayName={displayName}
                              shape="circle"
                              size="xs"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Avatar Color */}
                  <div>
                    <p className="text-xs font-bold text-slate-700 mb-2">Badge Color</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {AVATAR_COLORS.map((swatch) => {
                        const active = draftColor === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            title={swatch.label}
                            onClick={() => setDraftColor(swatch.id)}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform ${
                              active ? 'ring-2 ring-offset-1 ring-slate-900 scale-105' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: swatch.swatch }}
                          >
                            {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Icon Scale */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-700">Icon / Initials Scale</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {Math.round(draftAdj.avatarScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.75}
                      max={1.35}
                      step={0.05}
                      value={draftAdj.avatarScale}
                      onChange={(e) =>
                        setDraftAdj((p) => ({ ...p, avatarScale: Number(e.target.value) }))
                      }
                      className="w-full cursor-pointer"
                      style={{ accentColor: 'var(--accent-600)' }}
                    />
                  </div>
                </>
              )}

              {/* Frame Ring Style (applies to both photo & avatar) */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-700 mb-2">Profile Picture Ring Frame</p>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {PFP_RING_OPTIONS.map((ring) => (
                    <button
                      key={ring.id}
                      type="button"
                      onClick={() => setDraftAdj((p) => ({ ...p, ringStyle: ring.id }))}
                      className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        draftAdj.ringStyle === ring.id
                          ? 'theme-accent-bg border-transparent'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {ring.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setDraftAdj({ ...DEFAULT_PFP_ADJUSTMENTS })}
            className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="dojo-btn-secondary px-4 py-2 text-xs whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void handleApply()}
              disabled={saving || (mode === 'photo' && !draftRawUrl)}
              className="dojo-btn-primary px-5 py-2 text-xs whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5" />
              {saving ? 'Applying...' : 'Save Profile Picture'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
