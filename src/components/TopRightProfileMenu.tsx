import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  ImagePlus,
  LogIn,
  LogOut,
  Palette,
  SlidersHorizontal,
  Trash2,
  UserCircle2,
  Users,
} from 'lucide-react';
import {
  AVATAR_COLORS,
  AVATAR_ICON_OPTIONS,
  type UserCustomization,
} from '../lib/customization';
import {
  processProfilePhotoFile,
  type ProfilePhotoSource,
  type ProfilePictureAdjustments,
} from '../lib/profilePhoto';
import { ProfileAvatar } from './ProfileAvatar';

type TopRightProfileMenuProps = {
  displayName: string;
  userEmail: string | null;
  isSignedIn: boolean;
  customization: UserCustomization;
  activePhotoUrl: string | null;
  uploadedPhotoUrl: string | null;
  googlePhotoUrl: string | null;
  photoSource: ProfilePhotoSource;
  pfpAdjustments: ProfilePictureAdjustments;
  onUploadPhoto: (result: { rawUrl: string; croppedUrl: string }) => void;
  onSelectPhotoSource: (source: ProfilePhotoSource) => void;
  onRemoveUploadedPhoto: () => void;
  onUpdateCustomization: (patch: Partial<UserCustomization>) => void;
  onOpenPfpEditor: (initialMode?: 'photo' | 'avatar') => void;
  onOpenFriends: () => void;
  onOpenProfileStudio: () => void;
  onOpenCustomizeDrawer: () => void;
  onSignOut: () => void;
  onSignIn: () => void;
};

export function TopRightProfileMenu({
  displayName,
  userEmail,
  isSignedIn,
  customization,
  activePhotoUrl,
  uploadedPhotoUrl,
  googlePhotoUrl,
  photoSource,
  pfpAdjustments,
  onUploadPhoto,
  onSelectPhotoSource,
  onRemoveUploadedPhoto,
  onUpdateCustomization,
  onOpenPfpEditor,
  onOpenFriends,
  onOpenProfileStudio,
  onOpenCustomizeDrawer,
  onSignOut,
  onSignIn,
}: TopRightProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setPhotoError(null);
    setUploading(true);
    try {
      const processed = await processProfilePhotoFile(file);
      onUploadPhoto(processed);
      setOpen(false);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'Could not update profile picture.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => void handleFileChange(e)}
        className="hidden"
        aria-label="Upload profile picture"
      />

      {/* Top-Right Circular Profile Picture Trigger */}
      <button
        type="button"
        onClick={() => {
          setPhotoError(null);
          setOpen((prev) => !prev);
        }}
        aria-label="Open profile picture menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        title="Change profile picture & profile settings"
        className="group relative w-10 h-10 rounded-full p-0.5 border border-slate-200 hover:border-slate-400 bg-white shadow-2xs transition-all cursor-pointer flex items-center justify-center focus-visible:outline-2"
      >
        <ProfileAvatar
          icon={customization.avatarIcon}
          color={customization.avatarColor}
          displayName={displayName}
          photoUrl={activePhotoUrl}
          adjustments={pfpAdjustments}
          shape="circle"
          size="sm"
          className="w-full h-full"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs opacity-90 group-hover:opacity-100 transition-opacity"
        >
          <Camera className="w-2.5 h-2.5" />
        </span>
      </button>

      {/* Popover Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Change profile picture"
          className="absolute right-0 top-full mt-2.5 w-[320px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-bite-reveal"
        >
          {/* Current Picture Header + Upload Button */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                title="Click to upload a new photo"
                className="group relative rounded-full p-0.5 bg-white border border-slate-200 shadow-xs cursor-pointer shrink-0"
              >
                <ProfileAvatar
                  icon={customization.avatarIcon}
                  color={customization.avatarColor}
                  displayName={displayName}
                  photoUrl={activePhotoUrl}
                  adjustments={pfpAdjustments}
                  shape="circle"
                  size="lg"
                />
                <span className="absolute inset-0.5 rounded-full bg-slate-900/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-5 h-5" />
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-slate-900 truncate">{displayName}</p>
                <p className="text-xs text-slate-500 truncate">
                  {customization.scholarTag.trim() || userEmail || 'Guest Study Session'}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="dojo-btn-primary px-2.5 py-1 text-[11px] whitespace-nowrap"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    {uploading ? 'Updating...' : 'Upload'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenPfpEditor(
                        photoSource === 'uploaded' && uploadedPhotoUrl ? 'photo' : 'avatar'
                      );
                    }}
                    className="dojo-btn-soft px-2.5 py-1 text-[11px] whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    Adjust
                  </button>

                  {uploadedPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => onRemoveUploadedPhoto()}
                      aria-label="Remove uploaded photo"
                      title="Remove uploaded photo"
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {photoError && (
              <p className="mt-2.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5">
                {photoError}
              </p>
            )}

            {/* Quick Source Switchers when uploaded or Google photo exists */}
            {(uploadedPhotoUrl || googlePhotoUrl) && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-200/70">
                {uploadedPhotoUrl && (
                  <button
                    type="button"
                    onClick={() => onSelectPhotoSource('uploaded')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                      photoSource === 'uploaded'
                        ? 'theme-accent-bg'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    My Photo
                  </button>
                )}
                {googlePhotoUrl && (
                  <button
                    type="button"
                    onClick={() => onSelectPhotoSource('google')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                      photoSource === 'google'
                        ? 'theme-accent-bg'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Google Photo
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelectPhotoSource('avatar')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    photoSource === 'avatar'
                      ? 'theme-accent-bg'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Icon Avatar
                </button>
              </div>
            )}
          </div>

          {/* Instant Avatar Icon & Color Picker */}
          <div className="p-4 space-y-3.5">
            <div>
              <p className="text-[11px] font-bold text-slate-500 mb-2">
                Or choose an avatar badge
              </p>
              <div className="grid grid-cols-6 gap-1.5">
                {AVATAR_ICON_OPTIONS.map((opt) => {
                  const isActive =
                    photoSource === 'avatar' && customization.avatarIcon === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      title={opt.label}
                      aria-label={`Choose ${opt.label} avatar`}
                      onClick={() => {
                        onUpdateCustomization({ avatarIcon: opt.id });
                        onSelectPhotoSource('avatar');
                      }}
                      className={`p-1 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                        isActive
                          ? 'border-slate-900 bg-slate-100 scale-105'
                          : 'border-slate-200/80 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <ProfileAvatar
                        icon={opt.id}
                        color={customization.avatarColor}
                        displayName={displayName}
                        shape="circle"
                        size="xs"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold text-slate-500 mb-2">Badge color</p>
              <div className="flex items-center justify-between gap-1.5">
                {AVATAR_COLORS.map((swatch) => {
                  const active = customization.avatarColor === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.label}
                      aria-label={`Choose ${swatch.label} avatar color`}
                      onClick={() => {
                        onUpdateCustomization({ avatarColor: swatch.id });
                        onSelectPhotoSource('avatar');
                      }}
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
          </div>

          {/* Footer Shortcuts */}
          <div className="px-3 py-2.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-1">
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenProfileStudio();
                }}
                className="px-2 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-white hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                <UserCircle2 className="w-3.5 h-3.5 theme-accent-text" />
                Profile
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenFriends();
                }}
                className="px-2 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-white hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Users className="w-3.5 h-3.5 theme-accent-text" />
                Friends
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenCustomizeDrawer();
                }}
                className="px-2 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-white hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Palette className="w-3.5 h-3.5 theme-accent-text" />
                Theme
              </button>
            </div>

            {isSignedIn ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSignOut();
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-rose-50 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSignIn();
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold theme-accent-text-dark hover:bg-white inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
