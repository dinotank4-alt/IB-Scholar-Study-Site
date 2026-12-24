import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Camera,
  Check,
  Cloud,
  ImagePlus,
  LayoutGrid,
  LogOut,
  Palette,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import {
  EXAM_SESSION_OPTIONS,
  GRADE_LEVEL_OPTIONS,
  type ExamSession,
  type GradeLevel,
  type StudentProfile,
} from '../lib/firebase';
import { type StudyPreferences } from '../lib/preferences';
import { type DailyXpGoal } from '../lib/gamification';
import {
  ACCENT_THEMES,
  AVATAR_COLORS,
  AVATAR_ICON_OPTIONS,
  BACKGROUND_PATTERNS,
  BANNER_THEMES,
  CANVAS_THEMES,
  DEFAULT_CUSTOMIZATION,
  FONT_STYLES,
  SCHOLAR_TAG_SUGGESTIONS,
  SURFACE_STYLES,
  TEXT_SCALES,
  THEME_BUNDLE_PRESETS,
  getBannerSpec,
  type UserCustomization,
} from '../lib/customization';
import {
  processProfilePhotoFile,
  type ProfilePhotoSource,
  type ProfilePictureAdjustments,
} from '../lib/profilePhoto';
import { ProfileAvatar } from './ProfileAvatar';

type ProfileSettingsTab = 'profile' | 'webpage' | 'courses' | 'study';

type ProfileSettingsProps = {
  profile: StudentProfile | null;
  isSignedIn: boolean;
  userEmail: string | null;
  initialTab?: ProfileSettingsTab;
  displayName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  targetScore: number;
  selectedCourseIds: string[];
  hlCourseIds: string[];
  studyPrefs: StudyPreferences;
  dailyXpGoal: DailyXpGoal;
  customization: UserCustomization;
  activePhotoUrl?: string | null;
  uploadedPhotoUrl?: string | null;
  googlePhotoUrl?: string | null;
  photoSource?: ProfilePhotoSource;
  pfpAdjustments?: ProfilePictureAdjustments;
  onUploadPhoto?: (result: { rawUrl: string; croppedUrl: string }) => void;
  onSelectPhotoSource?: (source: ProfilePhotoSource) => void;
  onRemoveUploadedPhoto?: () => void;
  onOpenPfpEditor?: (initialMode?: 'photo' | 'avatar') => void;
  completedLessonsCount: number;
  masteredCardsCount: number;
  streakDays: number;
  totalXp: number;
  onUpdateStudyPrefs: (patch: Partial<StudyPreferences>) => void;
  onChangeDailyGoal: (goal: DailyXpGoal) => void;
  onUpdateCustomization: (patch: Partial<UserCustomization>) => void;
  onSaveProfile: (payload: {
    displayName: string;
    gradeLevel: GradeLevel;
    examSession: ExamSession;
    targetScore: number;
    selectedCourseIds: string[];
    hlCourseIds: string[];
    customization: UserCustomization;
  }) => Promise<void>;
  onOpenAuthModal: () => void;
  onSignOut: () => void;
  onResetProgress: () => void;
};

export function ProfileSettings({
  profile,
  isSignedIn,
  userEmail,
  initialTab = 'profile',
  displayName,
  gradeLevel,
  examSession,
  targetScore,
  selectedCourseIds,
  hlCourseIds,
  studyPrefs,
  dailyXpGoal,
  customization,
  activePhotoUrl = null,
  uploadedPhotoUrl = null,
  googlePhotoUrl = null,
  photoSource = 'avatar',
  pfpAdjustments,
  onUploadPhoto,
  onSelectPhotoSource,
  onRemoveUploadedPhoto,
  onOpenPfpEditor,
  completedLessonsCount,
  masteredCardsCount,
  streakDays,
  totalXp,
  onUpdateStudyPrefs,
  onChangeDailyGoal,
  onUpdateCustomization,
  onSaveProfile,
  onOpenAuthModal,
  onSignOut,
  onResetProgress,
}: ProfileSettingsProps) {
  const [activeTab, setActiveTab] = useState<ProfileSettingsTab>(initialTab);
  const [nameInput, setNameInput] = useState(displayName);
  const [gradeInput, setGradeInput] = useState<GradeLevel>(gradeLevel);
  const [sessionInput, setSessionInput] = useState<ExamSession>(examSession);
  const [scoreInput, setScoreInput] = useState<number>(targetScore);
  const [coursesInput, setCoursesInput] = useState<string[]>(selectedCourseIds);
  const [hlInput, setHlInput] = useState<string[]>(hlCourseIds);

  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUploadPhoto) return;
    setErrorMsg(null);
    setSavedNotice(null);
    setUploadingPhoto(true);
    try {
      const processed = await processProfilePhotoFile(file);
      onUploadPhoto(processed);
      setSavedNotice('Profile picture updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update profile picture.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setNameInput(displayName);
    setGradeInput(gradeLevel);
    setSessionInput(examSession);
    setScoreInput(targetScore);
    setCoursesInput(selectedCourseIds);
    setHlInput(hlCourseIds);
  }, [displayName, gradeLevel, examSession, targetScore, selectedCourseIds, hlCourseIds]);

  const toggleCourse = (subjectId: string) => {
    setSavedNotice(null);
    setErrorMsg(null);
    if (coursesInput.includes(subjectId)) {
      if (coursesInput.length <= 1) {
        setErrorMsg('Keep at least 1 IB course selected.');
        return;
      }
      setCoursesInput((prev) => prev.filter((id) => id !== subjectId));
      setHlInput((prev) => prev.filter((id) => id !== subjectId));
      return;
    }
    if (coursesInput.length >= 11) {
      setErrorMsg('You can select up to 11 courses.');
      return;
    }
    setCoursesInput((prev) => [...prev, subjectId]);
  };

  const toggleCourseLevel = (subjectId: string, level: 'HL' | 'SL') => {
    setSavedNotice(null);
    if (level === 'HL') {
      if (!hlInput.includes(subjectId)) {
        setHlInput((prev) => [...prev, subjectId]);
      }
    } else {
      setHlInput((prev) => prev.filter((id) => id !== subjectId));
    }
  };

  const handleSave = async () => {
    setErrorMsg(null);
    setSavedNotice(null);

    if (coursesInput.length === 0) {
      setErrorMsg('Please select at least one IB course.');
      return;
    }

    setSaving(true);
    try {
      await onSaveProfile({
        displayName: nameInput.trim() || 'IB Scholar',
        gradeLevel: gradeInput,
        examSession: sessionInput,
        targetScore: Math.max(24, Math.min(45, Math.round(scoreInput))),
        selectedCourseIds: coursesInput,
        hlCourseIds: hlInput.filter((id) => coursesInput.includes(id)),
        customization,
      });
      setSavedNotice(
        isSignedIn
          ? 'Profile & customization synced to your cloud account.'
          : 'Profile & customization saved on this device.'
      );
    } catch (err) {
      console.error(err);
      setErrorMsg('Could not save profile right now. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const bannerSpec = getBannerSpec(customization.bannerTheme);
  const groupedSubjects = [1, 2, 3, 4, 5].map((g) => ({
    group: g,
    title:
      g === 1
        ? 'Group 1 · Studies in Language & Literature'
        : g === 2
        ? 'Group 2 · Language Acquisition'
        : g === 3
        ? 'Group 3 · Individuals & Societies'
        : g === 4
        ? 'Group 4 · Sciences'
        : 'Group 5 · Mathematics',
    subjects: IB_SUBJECTS.filter((s) => s.group === g),
  }));

  const previewName = nameInput.trim() || 'IB Scholar';

  return (
    <div className="space-y-6 pb-16">
      {/* Live Profile Banner Preview Masthead */}
      <section className="dojo-card overflow-hidden">
        <div
          className={`relative bg-gradient-to-r ${bannerSpec.gradientClass} px-6 sm:px-8 pt-6 pb-12 text-white`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white/85">
              {customization.workspaceTitle.trim() || 'IB Scholar'} · Profile &amp; Webpage Studio
            </p>
            <div className="flex items-center gap-2">
              {isSignedIn ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/95 bg-white/15 backdrop-blur-xs px-3 py-1 rounded-lg">
                  <Cloud className="w-3.5 h-3.5" />
                  Cloud Sync On
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                >
                  Sign in to sync across devices
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-8 pb-6 -mt-8 relative z-10">
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => void handlePhotoFileChange(e)}
            className="hidden"
            aria-label="Upload new profile picture"
          />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4 min-w-0">
              <button
                type="button"
                onClick={() =>
                  onOpenPfpEditor
                    ? onOpenPfpEditor(
                        photoSource === 'uploaded' && uploadedPhotoUrl ? 'photo' : 'avatar'
                      )
                    : photoInputRef.current?.click()
                }
                disabled={uploadingPhoto}
                title="Adjust or change profile picture"
                className="group relative p-1.5 rounded-full bg-white shadow-md shrink-0 cursor-pointer"
              >
                <ProfileAvatar
                  icon={customization.avatarIcon}
                  color={customization.avatarColor}
                  displayName={previewName}
                  photoUrl={activePhotoUrl}
                  adjustments={pfpAdjustments}
                  shape="circle"
                  size="xl"
                />
                <span className="absolute inset-1.5 rounded-full bg-slate-900/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6" />
                </span>
              </button>
              <div className="pb-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight truncate">
                    {previewName}
                  </h1>
                  {customization.scholarTag.trim() && (
                    <span className="text-xs font-bold theme-accent-text">
                      · {customization.scholarTag.trim()}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {gradeInput} · {sessionInput} · Target {scoreInput}/45 · {coursesInput.length}{' '}
                  courses ({hlInput.length} HL)
                </p>
                {customization.studyMotto.trim() && (
                  <p className="text-xs text-slate-500 italic mt-1 truncate">
                    “{customization.studyMotto.trim()}”
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 sm:pb-1 shrink-0">
              <div className="text-right hidden md:block pr-2 border-r border-slate-200">
                <p className="text-xs font-bold text-slate-900 tabular-nums">
                  {totalXp.toLocaleString()} XP · {streakDays}d streak
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  {completedLessonsCount} lessons · {masteredCardsCount} cards
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving}
                className="dojo-btn-primary px-4 py-2.5 text-sm whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-semibold text-rose-800">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              {errorMsg}
            </div>
          )}

          {savedNotice && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-800">
              <Check className="w-4 h-4 shrink-0 text-emerald-600" />
              {savedNotice}
            </div>
          )}
        </div>
      </section>

      {/* Studio Section Tabs */}
      <nav aria-label="Customization sections" className="flex flex-wrap items-center gap-2">
        <div className="dojo-segmented flex-wrap">
          {(
            [
              { id: 'profile', label: 'Profile & Identity', icon: UserCircle2 },
              { id: 'webpage', label: 'Webpage Appearance', icon: Palette },
              { id: 'courses', label: 'My IB Courses', icon: BookOpen },
              { id: 'study', label: 'Study & Account', icon: SlidersHorizontal },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'theme-accent-text' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* TAB 1: PROFILE & IDENTITY */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          {/* Profile Picture Upload + Avatar Badge & Color */}
          <section className="dojo-card p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Profile Picture &amp; Avatar Badge
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload any photo from your device or choose a crisp pixel badge &amp; color.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  disabled={uploadingPhoto}
                  className="dojo-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  {uploadingPhoto ? 'Uploading...' : uploadedPhotoUrl ? 'Change Photo' : 'Upload Photo'}
                </button>
                {onOpenPfpEditor && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPfpEditor(
                        photoSource === 'uploaded' && uploadedPhotoUrl ? 'photo' : 'avatar'
                      )
                    }
                    className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 theme-accent-text" />
                    Adjust PFP &amp; Frame
                  </button>
                )}
                {googlePhotoUrl && onSelectPhotoSource && (
                  <button
                    type="button"
                    onClick={() => onSelectPhotoSource('google')}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                      photoSource === 'google'
                        ? 'theme-accent-soft'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Use Google Photo
                  </button>
                )}
                {uploadedPhotoUrl && onRemoveUploadedPhoto && (
                  <button
                    type="button"
                    onClick={() => onRemoveUploadedPhoto()}
                    className="dojo-btn-soft px-3 py-2 text-xs whitespace-nowrap hover:text-rose-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove Photo
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold text-slate-700 mb-2.5">Avatar Style</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {AVATAR_ICON_OPTIONS.map((opt) => {
                    const selected =
                      photoSource === 'avatar' && customization.avatarIcon === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onUpdateCustomization({ avatarIcon: opt.id });
                          onSelectPhotoSource?.('avatar');
                        }}
                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'theme-accent-soft shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <ProfileAvatar
                          icon={opt.id}
                          color={customization.avatarColor}
                          displayName={previewName}
                          size="sm"
                        />
                        <span className="text-[11px] font-bold text-slate-700 truncate max-w-full">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-xs font-bold text-slate-700 mb-2.5">Avatar Color</p>
                <div className="grid grid-cols-4 gap-2">
                  {AVATAR_COLORS.map((swatch) => {
                    const selected = customization.avatarColor === swatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => {
                          onUpdateCustomization({ avatarColor: swatch.id });
                          onSelectPhotoSource?.('avatar');
                        }}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'border-slate-900 bg-slate-50'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white shadow-xs"
                          style={{ backgroundColor: swatch.swatch }}
                        >
                          {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-700">
                          {swatch.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Profile & Home Banner Theme */}
          <section className="dojo-card p-6 space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Profile &amp; Welcome Banner</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Styles your profile header above and gently tints your Home Dashboard greeting card.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BANNER_THEMES.map((banner) => {
                const selected = customization.bannerTheme === banner.id;
                return (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => onUpdateCustomization({ bannerTheme: banner.id })}
                    className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-slate-900 ring-2 ring-slate-900/15'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="h-12 w-full flex items-end justify-end p-2"
                      style={{ background: banner.previewStyle }}
                    >
                      {selected && (
                        <span className="w-5 h-5 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xs">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className="px-3 py-2 bg-white">
                      <p className="text-xs font-bold text-slate-900 truncate">{banner.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Personal Bio, Tag & Academic Details */}
          <section className="dojo-card p-6 space-y-5">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Identity &amp; IB Academic Profile</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Personalize your name, scholar title, daily motto, and IB examination targets.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    setSavedNotice(null);
                  }}
                  maxLength={80}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Scholar Title / Focus Tag
                </label>
                <input
                  type="text"
                  value={customization.scholarTag}
                  onChange={(e) =>
                    onUpdateCustomization({ scholarTag: e.target.value.slice(0, 40) })
                  }
                  maxLength={40}
                  placeholder="e.g., STEM HL Scholar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {SCHOLAR_TAG_SUGGESTIONS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onUpdateCustomization({ scholarTag: tag })}
                      className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 px-2 py-0.5 rounded-md cursor-pointer transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Personal Study Motto
                </label>
                <input
                  type="text"
                  value={customization.studyMotto}
                  onChange={(e) =>
                    onUpdateCustomization({ studyMotto: e.target.value.slice(0, 120) })
                  }
                  maxLength={120}
                  placeholder="e.g., Small daily wins add up to a 42+ Diploma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  IB Year / Grade Level
                </label>
                <select
                  value={gradeInput}
                  onChange={(e) => {
                    setGradeInput(e.target.value as GradeLevel);
                    setSavedNotice(null);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                >
                  {GRADE_LEVEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Target IB Exam Session
                </label>
                <select
                  value={sessionInput}
                  onChange={(e) => {
                    setSessionInput(e.target.value as ExamSession);
                    setSavedNotice(null);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                >
                  {EXAM_SESSION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Target IB Diploma Score
                  </label>
                  <span className="text-sm font-extrabold theme-accent-text tabular-nums">
                    {scoreInput} / 45
                  </span>
                </div>
                <input
                  type="range"
                  min={24}
                  max={45}
                  value={scoreInput}
                  onChange={(e) => {
                    setScoreInput(Number(e.target.value));
                    setSavedNotice(null);
                  }}
                  className="w-full cursor-pointer"
                  style={{ accentColor: 'var(--accent-600)' }}
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1 tabular-nums">
                  <span>24 (Pass)</span>
                  <span>36</span>
                  <span>40</span>
                  <span>45 (Max)</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving}
                className="dojo-btn-primary px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Profile Details'}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: WEBPAGE APPEARANCE & LAYOUT */}
      {activeTab === 'webpage' && (
        <div className="space-y-6">
          {/* 1-Click Theme Bundles */}
          <section className="dojo-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 theme-accent-text" />
                  1-Click Webpage Themes
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transform colors, paper canvas, fonts, and card styling together — or fine-tune each option below.
                </p>
              </div>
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
                    workspaceTitle: DEFAULT_CUSTOMIZATION.workspaceTitle,
                    compactSidebar: DEFAULT_CUSTOMIZATION.compactSidebar,
                    showProgressStrip: DEFAULT_CUSTOMIZATION.showProgressStrip,
                    showStudyTools: DEFAULT_CUSTOMIZATION.showStudyTools,
                    showUploadBanner: DEFAULT_CUSTOMIZATION.showUploadBanner,
                    showUpNext: DEFAULT_CUSTOMIZATION.showUpNext,
                    showDailyQuests: DEFAULT_CUSTOMIZATION.showDailyQuests,
                  })
                }
                className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Webpage to Default
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'theme-accent-soft shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {preset.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="w-4 h-4 rounded-full border border-slate-300"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      {isActive && <Check className="w-4 h-4 theme-accent-text" />}
                    </div>
                    <p className="text-sm font-extrabold text-slate-900 mt-2.5">{preset.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{preset.tagline}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Colors, Canvas & Background Texture */}
          <section className="dojo-card p-6 space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Colors, Canvas &amp; Paper Texture</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every preset keeps high text contrast across lessons, flashcards, and quizzes.
              </p>
            </div>

            {/* Accent Color */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2.5">Accent Color</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ACCENT_THEMES.map((accent) => {
                  const active = customization.accentTheme === accent.id;
                  return (
                    <button
                      key={accent.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ accentTheme: accent.id })}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'border-slate-900 bg-slate-50 shadow-2xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: accent.swatch }}
                      >
                        {active && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="text-xs font-bold text-slate-800 truncate">
                        {accent.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Page Canvas */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2.5">Page Background Canvas</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CANVAS_THEMES.map((canvas) => {
                  const active = customization.canvasTheme === canvas.id;
                  return (
                    <button
                      key={canvas.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ canvasTheme: canvas.id })}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'theme-accent-soft'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-lg border border-slate-300 shrink-0 shadow-2xs"
                        style={{ backgroundColor: canvas.bgHex }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 truncate">
                          {canvas.label}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">{canvas.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pattern Overlay */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2.5">Subtle Page Texture</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BACKGROUND_PATTERNS.map((pattern) => {
                  const active = customization.backgroundPattern === pattern.id;
                  return (
                    <button
                      key={pattern.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ backgroundPattern: pattern.id })}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'theme-accent-soft'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-extrabold text-slate-900">{pattern.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{pattern.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Typography, Surface Style & Reading Scale */}
          <section className="dojo-card p-6 space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Typography, Surface Style &amp; Text Size
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Choose between modern geometric sans, classic literary serif, or crisp pixel-style headings.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-700 mb-2.5">Heading Font Style</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FONT_STYLES.map((font) => {
                  const active = customization.fontStyle === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => onUpdateCustomization({ fontStyle: font.id })}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'theme-accent-soft'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p
                        className="text-2xl font-extrabold text-slate-900"
                        style={{ fontFamily: font.displayStack }}
                      >
                        IB Scholar
                      </p>
                      <p className="text-xs font-extrabold text-slate-900 mt-2">{font.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{font.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold text-slate-700 mb-2.5">Card &amp; Button Corners</p>
                <div className="space-y-2">
                  {SURFACE_STYLES.map((surf) => {
                    const active = customization.surfaceStyle === surf.id;
                    return (
                      <button
                        key={surf.id}
                        type="button"
                        onClick={() => onUpdateCustomization({ surfaceStyle: surf.id })}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'theme-accent-soft'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{surf.label}</p>
                          <p className="text-[11px] text-slate-500">{surf.description}</p>
                        </div>
                        {active && <Check className="w-4 h-4 theme-accent-text shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-2.5">Reading Text Size</p>
                <div className="space-y-2">
                  {TEXT_SCALES.map((scale) => {
                    const active = customization.textScale === scale.id;
                    return (
                      <button
                        key={scale.id}
                        type="button"
                        onClick={() => onUpdateCustomization({ textScale: scale.id })}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'theme-accent-soft'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{scale.label}</p>
                          <p className="text-[11px] text-slate-500">Global scale {scale.pct}</p>
                        </div>
                        {active && <Check className="w-4 h-4 theme-accent-text shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Webpage Brand & Homepage Layout Widgets */}
          <section className="dojo-card p-6 space-y-5">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 theme-accent-text" />
              <h2 className="text-base font-extrabold text-slate-900">
                Webpage Title &amp; Dashboard Layout
              </h2>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Custom Workspace Name (shown in sidebar header)
              </label>
              <input
                type="text"
                value={customization.workspaceTitle}
                onChange={(e) =>
                  onUpdateCustomization({ workspaceTitle: e.target.value.slice(0, 32) })
                }
                maxLength={32}
                placeholder="IB Scholar (default)"
                className="w-full max-w-md px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="divide-y divide-slate-100 border-t border-slate-100 pt-1">
              {(
                [
                  {
                    key: 'compactSidebar',
                    title: 'Compact Sidebar Density',
                    desc: 'Tighter spacing in the left navigation rail to fit more courses without scrolling.',
                  },
                  {
                    key: 'showProgressStrip',
                    title: 'Home: Progress Snapshot Strip',
                    desc: 'Show Course Mastery, Daily XP Goal, Streak, and Projected Diploma on your homepage.',
                  },
                  {
                    key: 'showStudyTools',
                    title: 'Home: Quick Study Tools Row',
                    desc: 'Show 1-click tiles for Flashcards, Practice Quiz, Score Planner, and DP Core.',
                  },
                  {
                    key: 'showUploadBanner',
                    title: 'Home: Upload My Notes Banner',
                    desc: 'Show the quick shortcut card to turn your own PDFs or notes into study sets.',
                  },
                  {
                    key: 'showUpNext',
                    title: 'Home: Up Next Lesson Queue',
                    desc: 'Show your next recommended micro-lessons across enrolled IB subjects.',
                  },
                  {
                    key: 'showDailyQuests',
                    title: 'Home: Daily Streak & Quests Card',
                    desc: 'Show your daily XP bar, claimable quests, and 7-day activity calendar.',
                  },
                ] as const
              ).map((item) => {
                const enabled = customization[item.key];
                return (
                  <div
                    key={item.key}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() =>
                        onUpdateCustomization({ [item.key]: !enabled } as Partial<UserCustomization>)
                      }
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                        enabled ? 'theme-accent-bg' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: ENROLLED IB COURSES */}
      {activeTab === 'courses' && (
        <section className="dojo-card p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Your IB Courses &amp; Levels</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Pick the courses you take and toggle each between SL and HL.
              </p>
            </div>
            <span className="text-xs font-bold theme-accent-text tabular-nums">
              {coursesInput.length} selected · {hlInput.length} HL ·{' '}
              {coursesInput.length - hlInput.length} SL
            </span>
          </div>

          <div className="space-y-5">
            {groupedSubjects.map(({ group, title, subjects }) => (
              <div key={group}>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  {title}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {subjects.map((subj) => {
                    const isSelected = coursesInput.includes(subj.id);
                    const isHL = hlInput.includes(subj.id);
                    return (
                      <div
                        key={subj.id}
                        className={`rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
                          isSelected
                            ? 'theme-accent-soft'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCourse(subj.id)}
                          className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'theme-accent-bg border-transparent'
                                : 'bg-white border-slate-300'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-slate-900 truncate">
                              {subj.name}
                            </span>
                            <span className="block text-[11px] text-slate-500">
                              {subj.topics.length} units
                            </span>
                          </span>
                        </button>

                        {isSelected && (
                          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleCourseLevel(subj.id, 'SL')}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                                !isHL
                                  ? 'theme-accent-bg'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              SL
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCourseLevel(subj.id, 'HL')}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                                isHL
                                  ? 'theme-accent-bg'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              HL
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="dojo-btn-primary px-5 py-2.5 text-sm whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Course List'}
            </button>
          </div>
        </section>
      )}

      {/* TAB 4: STUDY PREFERENCES & ACCOUNT */}
      {activeTab === 'study' && (
        <div className="space-y-6">
          <section className="dojo-card p-6 space-y-5">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Study &amp; Lesson Preferences</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Customize how lessons, daily XP goals, and worked examples behave while you study.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">Daily XP Goal</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pick a realistic daily study target for your streak.
                  </p>
                </div>
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 gap-1 self-start sm:self-auto">
                  {([100, 250, 500] as const).map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => onChangeDailyGoal(goal)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        dailyXpGoal === goal
                          ? 'theme-accent-bg shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {goal === 100
                        ? '100 XP · Casual'
                        : goal === 250
                        ? '250 XP · Regular'
                        : '500 XP · Intense'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">Lesson Reading Density</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Choose standard compact spacing or spacious line padding inside lessons.
                  </p>
                </div>
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 gap-1 self-start sm:self-auto">
                  {(['standard', 'spacious'] as const).map((density) => (
                    <button
                      key={density}
                      type="button"
                      onClick={() => onUpdateStudyPrefs({ readingDensity: density })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors capitalize ${
                        studyPrefs.readingDensity === density
                          ? 'theme-accent-bg shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {density}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">Keyboard Shortcuts in Lessons</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Press 1–4 to pick an answer and Enter to check or continue.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={studyPrefs.keyboardNavigation}
                  onClick={() =>
                    onUpdateStudyPrefs({ keyboardNavigation: !studyPrefs.keyboardNavigation })
                  }
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    studyPrefs.keyboardNavigation ? 'theme-accent-bg' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      studyPrefs.keyboardNavigation ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">Auto-Reveal Worked Example Steps</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Show all steps immediately instead of revealing one step at a time.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={studyPrefs.autoRevealWorkedSteps}
                  onClick={() =>
                    onUpdateStudyPrefs({
                      autoRevealWorkedSteps: !studyPrefs.autoRevealWorkedSteps,
                    })
                  }
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    studyPrefs.autoRevealWorkedSteps ? 'theme-accent-bg' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      studyPrefs.autoRevealWorkedSteps ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="py-4 last:pb-0 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">Show Exam Hints Automatically</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Keep IB markscheme hints visible on practice questions without clicking Hint.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={studyPrefs.showQuestionHints}
                  onClick={() =>
                    onUpdateStudyPrefs({ showQuestionHints: !studyPrefs.showQuestionHints })
                  }
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    studyPrefs.showQuestionHints ? 'theme-accent-bg' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      studyPrefs.showQuestionHints ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          <section className="dojo-card p-6 space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Account &amp; Progress</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isSignedIn
                  ? `Signed in as ${userEmail || profile?.email || 'your account'}`
                  : 'Currently studying in Guest Mode — progress is stored locally in this browser.'}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                <p className="text-[11px] font-semibold text-slate-500">Lessons Done</p>
                <p className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                  {completedLessonsCount}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                <p className="text-[11px] font-semibold text-slate-500">Cards Mastered</p>
                <p className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                  {masteredCardsCount}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                <p className="text-[11px] font-semibold text-slate-500">Total XP</p>
                <p className="text-lg font-extrabold theme-accent-text tabular-nums mt-0.5">
                  {totalXp.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                <p className="text-[11px] font-semibold text-slate-500">Current Streak</p>
                <p className="text-lg font-extrabold text-orange-600 tabular-nums mt-0.5">
                  {streakDays}d
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2.5">
                {isSignedIn ? (
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="dojo-btn-secondary px-4 py-2 text-xs whitespace-nowrap"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenAuthModal}
                    className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                  >
                    Sign In / Create Free Account
                  </button>
                )}
              </div>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-700 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset study progress
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-rose-700">Clear all progress?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
