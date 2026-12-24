import { useState } from 'react';
import {
  Award,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Home,
  Layers,
  LogIn,
  LogOut,
  Palette,
  Trophy,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import { getNestedLessonsForSubtopic } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import type { ExamSession, GradeLevel } from '../lib/firebase';
import { type GamificationState } from '../lib/gamification';
import { type UserCustomization } from '../lib/customization';
import { type ProfilePictureAdjustments } from '../lib/profilePhoto';
import { ProfileAvatar } from './ProfileAvatar';

export type WorkspaceView =
  | 'home'
  | 'friends'
  | 'course'
  | 'cheatsheets'
  | 'upload-studio'
  | 'achievements'
  | 'core'
  | 'flashcards'
  | 'exam-prep'
  | 'score-planner'
  | 'settings';

interface CourseSidebarProps {
  activeView: WorkspaceView;
  selectedSubjectId: string;
  myCourseIds: string[];
  hlCourseIds: string[];
  completedLessons: Record<string, boolean>;
  gamification: GamificationState;
  customization: UserCustomization;
  profilePhotoUrl?: string | null;
  pfpAdjustments?: Partial<ProfilePictureAdjustments>;
  pendingFriendRequestsCount?: number;
  studentName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  targetScore: number;
  isSignedIn: boolean;
  userEmail?: string | null;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectView: (view: WorkspaceView) => void;
  onSelectCourse: (subjectId: string) => void;
  onOpenProfileSetup: () => void;
  onOpenQuickCustomize: () => void;
  onSignOut: () => void;
  onSignInFromGuest: () => void;
}

function getCourseProgress(
  subjectId: string,
  level: 'HL' | 'SL',
  completedLessons: Record<string, boolean>
): { completed: number; total: number } {
  const subject = IB_SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return { completed: 0, total: 0 };
  const relevantTopics = subject.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
  let total = 0;
  let completed = 0;
  for (const topic of relevantTopics) {
    topic.subtopics.forEach((_, idx) => {
      const nested = getNestedLessonsForSubtopic(topic.id, idx).filter((n) =>
        level === 'HL' ? true : !n.hlOnly
      );
      total += nested.length;
      for (const n of nested) {
        if (completedLessons[n.id]) completed += 1;
      }
    });
  }
  return { completed, total };
}

export function CourseSidebar({
  activeView,
  selectedSubjectId,
  myCourseIds,
  hlCourseIds,
  completedLessons,
  customization,
  profilePhotoUrl,
  pfpAdjustments,
  pendingFriendRequestsCount = 0,
  studentName,
  targetScore,
  isSignedIn,
  mobileOpen,
  onCloseMobile,
  onSelectView,
  onSelectCourse,
  onOpenProfileSetup,
  onOpenQuickCustomize,
  onSignOut,
  onSignInFromGuest,
}: CourseSidebarProps) {
  const [showOtherCourses, setShowOtherCourses] = useState(false);
  const compact = customization.compactSidebar;
  const workspaceBrand = customization.workspaceTitle.trim() || 'IB Scholar';

  const mySubjects = IB_SUBJECTS.filter((s) => myCourseIds.includes(s.id));
  const otherSubjects = IB_SUBJECTS.filter((s) => !myCourseIds.includes(s.id));

  const toolItems: {
    id: WorkspaceView;
    label: string;
    icon: typeof Home;
    iconColor: string;
  }[] = [
    { id: 'cheatsheets', label: 'Cheatsheets', icon: FileSpreadsheet, iconColor: 'text-teal-600' },
    { id: 'upload-studio', label: 'Upload & Generate', icon: Upload, iconColor: 'text-violet-600' },
    { id: 'flashcards', label: 'Flashcards', icon: Layers, iconColor: 'text-indigo-500' },
    { id: 'exam-prep', label: 'Practice Quiz', icon: ClipboardCheck, iconColor: 'text-emerald-600' },
    { id: 'score-planner', label: '45-Point Planner', icon: Calculator, iconColor: 'text-amber-500' },
    { id: 'core', label: 'DP Core', icon: Award, iconColor: 'text-cyan-600' },
    { id: 'achievements', label: 'Quests & Streak', icon: Trophy, iconColor: 'text-orange-500' },
  ];

  const handlePickCourse = (subjectId: string) => {
    onSelectCourse(subjectId);
    onCloseMobile();
  };

  const handlePickView = (view: WorkspaceView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const sidebarContent = (
    <aside className="h-full w-64 theme-sidebar-surface text-slate-900 flex flex-col border-r select-none">
      {/* Clean Single-Row Brand */}
      <div className="px-4 h-16 flex items-center justify-between border-b border-slate-100 shrink-0">
        <button
          type="button"
          onClick={() => handlePickView('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
        >
          <span className="w-8 h-8 rounded-xl theme-accent-bg inline-flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 truncate group-hover:opacity-80 transition-opacity">
            {workspaceBrand}
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Friendly, Scannable Navigation List */}
      <div className={`flex-1 overflow-y-auto px-3 ${compact ? 'py-3 space-y-4' : 'py-4 space-y-6'}`}>
        {/* Primary Home & Friends Links */}
        <div className={compact ? 'space-y-0.5' : 'space-y-1'}>
          <button
            type="button"
            onClick={() => handlePickView('home')}
            className={`w-full text-left px-3 ${compact ? 'py-2' : 'py-2.5'} rounded-xl text-sm transition-all cursor-pointer flex items-center gap-2.5 whitespace-nowrap ${
              activeView === 'home'
                ? 'theme-accent-bg font-bold shadow-xs'
                : 'text-slate-700 font-semibold hover:bg-slate-100/70'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => handlePickView('friends')}
            className={`w-full text-left px-3 ${compact ? 'py-2' : 'py-2.5'} rounded-xl text-sm transition-all cursor-pointer flex items-center justify-between gap-2 whitespace-nowrap ${
              activeView === 'friends'
                ? 'theme-accent-bg font-bold shadow-xs'
                : 'text-slate-700 font-semibold hover:bg-slate-100/70'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 truncate">
              <Users className="w-4 h-4 shrink-0" />
              <span>Friends</span>
            </span>
            {pendingFriendRequestsCount > 0 && (
              <span
                className={`text-[11px] font-extrabold tabular-nums px-1.5 py-0.5 rounded-full ${
                  activeView === 'friends'
                    ? 'bg-white/25 text-white'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {pendingFriendRequestsCount}
              </span>
            )}
          </button>
        </div>

        {/* My Courses with Subject Color Bars */}
        <div>
          <div className="px-3 flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-slate-500">My Courses</p>
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              {mySubjects.length}
            </span>
          </div>

          <div className={compact ? 'space-y-0.5' : 'space-y-1'}>
            {mySubjects.map((subject) => {
              const theme = getSubjectTheme(subject.id);
              const isHl = hlCourseIds.includes(subject.id);
              const level = isHl ? 'HL' : 'SL';
              const { completed, total } = getCourseProgress(subject.id, level, completedLessons);
              const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
              const isSelected = activeView === 'course' && selectedSubjectId === subject.id;

              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => handlePickCourse(subject.id)}
                  className={`w-full text-left px-3 ${compact ? 'py-1.5' : 'py-2.5'} rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? `${theme.sidebarActiveBg} ${theme.sidebarActiveText} shadow-sm`
                      : 'text-slate-800 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm truncate ${isSelected ? 'font-bold' : 'font-semibold'}`}
                    >
                      {subject.shortName}
                    </span>
                    <span
                      className={`text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-white/85 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {level} · {completed}/{total}
                    </span>
                  </div>
                  <div
                    className={`${compact ? 'mt-1' : 'mt-1.5'} h-1.5 w-full rounded-full overflow-hidden ${
                      isSelected ? 'bg-white/30' : 'bg-slate-100'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${
                        isSelected ? 'bg-white' : theme.progressFill
                      }`}
                      style={{ width: `${Math.max(pct, completed > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {otherSubjects.length > 0 && (
            <div className="mt-2.5">
              <button
                type="button"
                onClick={() => setShowOtherCourses((prev) => !prev)}
                className="w-full px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-700 flex items-center justify-between cursor-pointer"
              >
                <span>All IB courses (+{otherSubjects.length})</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showOtherCourses ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showOtherCourses && (
                <div className="mt-1 space-y-0.5">
                  {otherSubjects.map((subject) => {
                    const theme = getSubjectTheme(subject.id);
                    const { completed, total } = getCourseProgress(
                      subject.id,
                      'HL',
                      completedLessons
                    );
                    const isSelected = activeView === 'course' && selectedSubjectId === subject.id;
                    return (
                      <button
                        key={subject.id}
                        type="button"
                        onClick={() => handlePickCourse(subject.id)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? `${theme.sidebarActiveBg} text-white font-bold`
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-xs font-medium truncate">{subject.shortName}</span>
                        <span
                          className={`text-xs tabular-nums shrink-0 ${
                            isSelected ? 'text-white/80' : 'text-slate-400'
                          }`}
                        >
                          {completed}/{total}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Study Tools */}
        <div className="pt-4 border-t border-slate-100">
          <p className="px-3 text-xs font-bold text-slate-500 mb-2">Study Tools</p>
          <nav aria-label="Study workspace sections" className={compact ? 'space-y-0.5' : 'space-y-1'}>
            {toolItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickView(item.id)}
                  className={`w-full text-left px-3 ${compact ? 'py-1.5' : 'py-2'} rounded-xl text-sm transition-colors cursor-pointer flex items-center gap-2.5 whitespace-nowrap ${
                    isActive
                      ? 'theme-accent-bg font-bold shadow-sm'
                      : 'text-slate-700 font-medium hover:bg-slate-100/70 hover:text-slate-950'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : item.iconColor}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Clean Account, Customization & Settings Footer */}
      <div className="px-3 py-3 border-t border-slate-100 bg-slate-50/70 shrink-0 space-y-2">
        <button
          type="button"
          onClick={() => {
            onOpenQuickCustomize();
            onCloseMobile();
          }}
          className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 text-xs font-bold text-slate-700 flex items-center justify-between gap-2 cursor-pointer transition-colors"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Palette className="w-3.5 h-3.5 theme-accent-text shrink-0" />
            <span>Customize Theme</span>
          </span>
          <span className="w-2.5 h-2.5 rounded-full theme-accent-bg shrink-0" aria-hidden="true" />
        </button>

        {isSignedIn ? (
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => {
                onOpenProfileSetup();
                onCloseMobile();
              }}
              className={`flex-1 min-w-0 text-left px-2 py-1.5 rounded-xl transition-colors cursor-pointer flex items-center gap-2.5 ${
                activeView === 'settings'
                  ? 'theme-accent-bg'
                  : 'hover:bg-white text-slate-800'
              }`}
            >
              <ProfileAvatar
                icon={customization.avatarIcon}
                color={customization.avatarColor}
                displayName={studentName}
                photoUrl={profilePhotoUrl}
                adjustments={pfpAdjustments}
                shape="circle"
                size="xs"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{studentName}</p>
                <p
                  className={`text-[11px] tabular-nums truncate ${
                    activeView === 'settings' ? 'text-white/80' : 'text-slate-500'
                  }`}
                >
                  {customization.scholarTag.trim() || `Goal ${targetScore}/45 · Profile`}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              title="Sign Out"
              aria-label="Sign out"
              className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                onOpenProfileSetup();
                onCloseMobile();
              }}
              className={`w-full text-left px-2 py-1.5 rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-2.5 ${
                activeView === 'settings'
                  ? 'theme-accent-bg font-bold'
                  : 'text-slate-700 font-semibold hover:bg-white'
              }`}
            >
              <ProfileAvatar
                icon={customization.avatarIcon}
                color={customization.avatarColor}
                displayName={studentName}
                photoUrl={profilePhotoUrl}
                adjustments={pfpAdjustments}
                shape="circle"
                size="xs"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{studentName}</p>
                <p
                  className={`text-[11px] truncate ${
                    activeView === 'settings' ? 'text-white/80' : 'text-slate-500'
                  }`}
                >
                  Profile &amp; Settings
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                onSignInFromGuest();
                onCloseMobile();
              }}
              className="dojo-btn-primary w-full py-2 px-3 text-xs whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In to Save
            </button>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:z-30">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
