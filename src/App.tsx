import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ArrowRight, Flame, Menu, MessageCircle, Palette, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { IB_SUBJECTS } from './data/subjects';
import { getNestedLesson, getNestedLessonsForSubtopic, TOTAL_LESSONS_COUNT } from './data/lessons';
import { CAS_OUTCOMES, type CoreGrade } from './data/core';
import { FLASHCARDS, PRACTICE_QUESTIONS } from './data/studyTools';
import {
  auth,
  deleteCustomStudySetFromFirestore,
  fetchCustomStudySets,
  fetchStudentWorkspace,
  refreshVerifiedUser,
  resendVerificationEmail,
  saveCustomStudySetToFirestore,
  saveOnboardingWorkspace,
  saveStudyProgressToFirestore,
  saveUserCustomizationToFirestore,
  sendPasswordReset,
  signInWithEmail,
  signInWithGooglePopup,
  signOutAccount,
  signUpWithEmail,
  type CustomStudySet,
  type ExamSession,
  type GradeLevel,
  type StudentProfile,
  type StudyProgressPayload,
} from './lib/firebase';
import {
  DEFAULT_GAMIFICATION,
  XP_REWARDS,
  applyXpEvent,
  claimDailyQuest,
  normalizeGamificationForToday,
  sanitizeGamificationState,
  type BadgeDefinition,
  type DailyXpGoal,
} from './lib/gamification';
import {
  loadStudyPreferences,
  saveStudyPreferences,
  type StudyPreferences,
} from './lib/preferences';
import {
  applyWebpageCustomizationToDom,
  loadLocalCustomization,
  sanitizeCustomization,
  saveLocalCustomization,
  type UserCustomization,
} from './lib/customization';
import {
  DEFAULT_PFP_ADJUSTMENTS,
  loadLocalPfpAdjustments,
  loadLocalPhotoSource,
  loadLocalProfilePhoto,
  loadLocalRawProfilePhoto,
  sanitizePfpAdjustments,
  saveLocalPfpAdjustments,
  saveLocalPhotoSource,
  saveLocalProfilePhoto,
  saveLocalRawProfilePhoto,
  type ProfilePhotoSource,
  type ProfilePictureAdjustments,
} from './lib/profilePhoto';
import {
  fetchMyFriendshipsWithProfiles,
  fetchMyPublicProfile,
  loadLocalFriendsDiscoverable,
  saveLocalFriendsDiscoverable,
  syncMyPublicProfile,
} from './lib/friends';
import { CourseSidebar, type WorkspaceView } from './components/CourseSidebar';
import { WelcomeOnboarding, type OnboardingDraft } from './components/WelcomeOnboarding';
import { HomeDashboard } from './components/HomeDashboard';
import { FriendsPage } from './components/FriendsPage';
import { ProfileSettings } from './components/ProfileSettings';
import { QuickCustomizeDrawer } from './components/QuickCustomizeDrawer';
import { TopRightProfileMenu } from './components/TopRightProfileMenu';
import { ProfilePictureEditorModal } from './components/ProfilePictureEditorModal';
import { SyllabusExplorer, type ActiveLessonSession } from './components/SyllabusExplorer';
import {
  SubtopicLessonReader,
  type LessonXpAwardPayload,
} from './components/SubtopicLessonReader';
import { GamificationHub } from './components/GamificationHub';
import { DpCoreWorkbench } from './components/DpCoreWorkbench';
import { FlashcardsAndTerms, type CardConfidence } from './components/FlashcardsAndTerms';
import { PracticeExam } from './components/PracticeExam';
import {
  DiplomaScorePlanner,
  evaluateDiplomaEligibility,
  type PlannedSubject,
} from './components/DiplomaScorePlanner';
import { StudyUploadStudio } from './components/StudyUploadStudio';
import { CheatsheetLibrary } from './components/CheatsheetLibrary';
import {
  StudyTutorChatbot,
  type ExternalTutorRequest,
  type TutorContext,
} from './components/StudyTutorChatbot';

const LOCAL_STORAGE_KEY = 'diploma-atlas-ibdp-workspace-v4';
const LOCAL_CUSTOM_SETS_KEY = 'ib-scholar-custom-study-sets-v1';

interface LocalWorkspaceStore {
  guestProfile: OnboardingDraft | null;
  progress: StudyProgressPayload;
}

function loadLocalCustomSets(): CustomStudySet[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_CUSTOM_SETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CustomStudySet[]) : [];
  } catch {
    return [];
  }
}

const DEFAULT_SELECTED_COURSES = [
  'eng-a-langlit',
  'spanish-b',
  'economics',
  'business-management',
  'chemistry',
  'math-aa',
];
const DEFAULT_HL_COURSES = ['business-management', 'chemistry', 'math-aa'];

const LEGACY_COURSE_ID_MAP: Record<string, string> = {
  'eng-a': 'eng-a-langlit',
  'span-b': 'spanish-b',
  'lang-b': 'spanish-b',
  econ: 'economics',
  chem: 'chemistry',
  bio: 'biology',
};

function normalizeCourseIds(ids: string[]): string[] {
  const validIds = new Set(IB_SUBJECTS.map((s) => s.id));
  const mapped = ids
    .map((id) => LEGACY_COURSE_ID_MAP[id] ?? id)
    .filter((id) => validIds.has(id));
  return Array.from(new Set(mapped));
}

const DEFAULT_PLANNED_SUBJECTS: PlannedSubject[] = [
  { id: 'plan-1', group: 1, name: 'English A: Lang & Lit', level: 'SL', grade: 6 },
  { id: 'plan-2', group: 2, name: 'Spanish B', level: 'SL', grade: 6 },
  { id: 'plan-3', group: 3, name: 'Economics', level: 'SL', grade: 6 },
  { id: 'plan-4', group: 3, name: 'Business Mgmt', level: 'HL', grade: 6 },
  { id: 'plan-5', group: 4, name: 'Chemistry', level: 'HL', grade: 6 },
  { id: 'plan-6', group: 5, name: 'Math AA', level: 'HL', grade: 6 },
];

const DEFAULT_PROGRESS: StudyProgressPayload = {
  completedLessons: { 'chem-s1-0-0': true, 'bm-1-0-0': true, 'econ-1-0-0': true },
  eeMilestones: { 'ee-m1': true, 'ee-m2': true },
  casOutcomes: { 'cas-1': true, 'cas-2': true, 'cas-3': true },
  cardConfidence: {},
  quizAnswers: {},
  plannedSubjects: DEFAULT_PLANNED_SUBJECTS,
  tokGrade: 'B',
  eeGrade: 'A',
  casComplete: true,
  gamification: DEFAULT_GAMIFICATION,
};

function buildPlannedSubjectsFromDraft(draft: OnboardingDraft): PlannedSubject[] {
  const picked = IB_SUBJECTS.filter((s) => draft.selectedCourseIds.includes(s.id));
  const targetPerSubject = Math.max(4, Math.min(7, Math.round((draft.targetScore - 2) / 6)));
  const rows: PlannedSubject[] = [];

  for (let i = 0; i < 6; i++) {
    const subj = picked[i];
    if (subj) {
      rows.push({
        id: `plan-${i + 1}`,
        group: subj.group,
        name: subj.shortName,
        level: draft.hlCourseIds.includes(subj.id) ? 'HL' : 'SL',
        grade: targetPerSubject,
      });
    } else {
      const fallback = DEFAULT_PLANNED_SUBJECTS[i];
      rows.push({ ...fallback, grade: targetPerSubject });
    }
  }
  return rows;
}

function loadLocalStore(): LocalWorkspaceStore {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return { guestProfile: null, progress: DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<LocalWorkspaceStore>;
    const normalizedGuest = parsed.guestProfile
      ? {
          ...parsed.guestProfile,
          selectedCourseIds:
            normalizeCourseIds(parsed.guestProfile.selectedCourseIds ?? []).length > 0
              ? normalizeCourseIds(parsed.guestProfile.selectedCourseIds ?? [])
              : DEFAULT_SELECTED_COURSES,
          hlCourseIds: normalizeCourseIds(parsed.guestProfile.hlCourseIds ?? []),
        }
      : null;
    return {
      guestProfile: normalizedGuest,
      progress: parsed.progress
        ? {
            ...DEFAULT_PROGRESS,
            ...parsed.progress,
            plannedSubjects:
              Array.isArray(parsed.progress.plannedSubjects) &&
              parsed.progress.plannedSubjects.length === 6
                ? parsed.progress.plannedSubjects
                : DEFAULT_PLANNED_SUBJECTS,
            gamification: sanitizeGamificationState(parsed.progress.gamification),
          }
        : DEFAULT_PROGRESS,
    };
  } catch {
    return { guestProfile: null, progress: DEFAULT_PROGRESS };
  }
}

export default function App() {
  const initialLocal = useMemo(() => loadLocalStore(), []);

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [cloudProfile, setCloudProfile] = useState<StudentProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const [guestProfile, setGuestProfile] = useState<OnboardingDraft | null>(
    initialLocal.guestProfile
  );
  const [inGuestOnboarding, setInGuestOnboarding] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [emailVerifiedTick, setEmailVerifiedTick] = useState(0);
  const [savingOnboarding, setSavingOnboarding] = useState(false);

  const [progress, setProgress] = useState<StudyProgressPayload>(initialLocal.progress);
  const [customSets, setCustomSets] = useState<CustomStudySet[]>(() => loadLocalCustomSets());
  const [studyPreferences, setStudyPreferences] = useState<StudyPreferences>(() =>
    loadStudyPreferences()
  );
  const [customization, setCustomization] = useState<UserCustomization>(() =>
    loadLocalCustomization()
  );
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(() =>
    loadLocalProfilePhoto()
  );
  const [rawPhotoUrl, setRawPhotoUrl] = useState<string | null>(
    () => loadLocalRawProfilePhoto() ?? loadLocalProfilePhoto()
  );
  const [pfpAdjustments, setPfpAdjustments] = useState<ProfilePictureAdjustments>(() =>
    loadLocalPfpAdjustments()
  );
  const [photoSource, setPhotoSource] = useState<ProfilePhotoSource>(() =>
    loadLocalPhotoSource()
  );
  const [pfpEditorOpen, setPfpEditorOpen] = useState(false);
  const [friendsDiscoverable, setFriendsDiscoverable] = useState<boolean>(() =>
    loadLocalFriendsDiscoverable()
  );
  const [pendingFriendRequestsCount, setPendingFriendRequestsCount] = useState(0);
  const [quickCustomizeOpen, setQuickCustomizeOpen] = useState(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState<
    'profile' | 'webpage' | 'courses' | 'study'
  >('profile');
  const [activeView, setActiveView] = useState<WorkspaceView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('chemistry');
  const [activeLessonSession, setActiveLessonSession] = useState<ActiveLessonSession | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [globalSearchFocused, setGlobalSearchFocused] = useState(false);
  const [tutorRequest, setTutorRequest] = useState<ExternalTutorRequest | null>(null);

  const openTutorChat = (prompt?: string, stageTitle?: string) => {
    setTutorRequest({
      id: Date.now() + Math.floor(Math.random() * 1000),
      prompt,
      stageTitle,
    });
  };

  const hydratedCloudRef = useRef(false);
  const syncTimeoutRef = useRef<number | null>(null);
  const customSyncTimeoutRef = useRef<number | null>(null);
  const publicProfileSyncTimeoutRef = useRef<number | null>(null);
  const lastCloudCustomJsonRef = useRef<string>('');
  const lastPublicProfileJsonRef = useRef<string>('');
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const allSearchableLessons = useMemo(() => {
    const entries: {
      subjectId: string;
      subjectName: string;
      subjectShortName: string;
      topicId: string;
      topicCode: string;
      topicTitle: string;
      subIndex: number;
      parentSubtopicTitle: string;
      microIndex: number;
      lessonId: string;
      title: string;
      hlOnly?: boolean;
      searchBlob: string;
    }[] = [];

    for (const subject of IB_SUBJECTS) {
      for (const topic of subject.topics) {
        topic.subtopics.forEach((subTitle, subIndex) => {
          const nested = getNestedLessonsForSubtopic(topic.id, subIndex);
          nested.forEach((micro) => {
            entries.push({
              subjectId: subject.id,
              subjectName: subject.name,
              subjectShortName: subject.shortName,
              topicId: topic.id,
              topicCode: topic.code,
              topicTitle: topic.title,
              subIndex,
              parentSubtopicTitle: subTitle,
              microIndex: micro.microIndex,
              lessonId: micro.id,
              title: micro.title,
              hlOnly: topic.hlOnly || micro.hlOnly,
              searchBlob:
                `${subject.name} ${subject.shortName} ${topic.code} ${topic.title} ${subTitle} ${micro.title}`.toLowerCase(),
            });
          });
        });
      }
    }
    return entries;
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setGlobalSearchFocused(false);
      }
    };
    const handleSlashShortcut = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGlobalSearchFocused(false);
        return;
      }
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current.focus();
        setGlobalSearchFocused(true);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleSlashShortcut);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleSlashShortcut);
    };
  }, []);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthError(null);

      if (!user) {
        setCloudProfile(null);
        hydratedCloudRef.current = false;
        setAuthReady(true);
        return;
      }

      setProfileLoading(true);
      try {
        const { profile, progress: remoteProgress } = await fetchStudentWorkspace(user.uid);
        const normalizedProfile = profile
          ? {
              ...profile,
              selectedCourseIds:
                normalizeCourseIds(profile.selectedCourseIds).length > 0
                  ? normalizeCourseIds(profile.selectedCourseIds)
                  : DEFAULT_SELECTED_COURSES,
              hlCourseIds: normalizeCourseIds(profile.hlCourseIds),
            }
          : null;
        setCloudProfile(normalizedProfile);
        if (normalizedProfile?.customization) {
          const cleanCustom = sanitizeCustomization(normalizedProfile.customization);
          lastCloudCustomJsonRef.current = JSON.stringify(cleanCustom);
          setCustomization(cleanCustom);
        }
        if (remoteProgress) {
          setProgress({
            ...DEFAULT_PROGRESS,
            ...remoteProgress,
            plannedSubjects:
              remoteProgress.plannedSubjects.length === 6
                ? remoteProgress.plannedSubjects
                : DEFAULT_PLANNED_SUBJECTS,
            gamification: sanitizeGamificationState(remoteProgress.gamification),
          });
        }
        if (normalizedProfile && normalizedProfile.selectedCourseIds.length > 0) {
          setSelectedSubjectId(
            normalizedProfile.selectedCourseIds.includes('chemistry')
              ? 'chemistry'
              : normalizedProfile.selectedCourseIds[0]
          );
        }
        if (normalizedProfile?.onboardingComplete) {
          try {
            const remoteSets = await fetchCustomStudySets(user.uid);
            setCustomSets(remoteSets);
          } catch (setErr) {
            console.error('Could not load custom study sets from Firestore:', setErr);
          }
          try {
            const [myPublic, myFriendRows] = await Promise.all([
              fetchMyPublicProfile(user.uid),
              fetchMyFriendshipsWithProfiles(user.uid),
            ]);
            if (myPublic) {
              setFriendsDiscoverable(myPublic.discoverable);
              saveLocalFriendsDiscoverable(myPublic.discoverable);
            }
            const incoming = myFriendRows.filter(
              (r) =>
                r.friendship.status === 'pending' && r.friendship.recipientUid === user.uid
            ).length;
            setPendingFriendRequestsCount(incoming);
          } catch (friendErr) {
            console.error('Could not load friends summary:', friendErr);
          }
        }
        hydratedCloudRef.current = Boolean(normalizedProfile?.onboardingComplete);
      } catch (err) {
        console.error('Failed loading Firebase student workspace:', err);
        setAuthError(
          'Could not load your synced profile. Please check your connection and try again.'
        );
      } finally {
        setProfileLoading(false);
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  // Persist local cache & study preferences
  useEffect(() => {
    try {
      window.localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ guestProfile, progress } satisfies LocalWorkspaceStore)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [guestProfile, progress]);

  useEffect(() => {
    saveStudyPreferences(studyPreferences);
  }, [studyPreferences]);

  useEffect(() => {
    applyWebpageCustomizationToDom(customization);
    saveLocalCustomization(customization);
  }, [customization]);

  // Debounced Firestore customization sync (quota-efficient >= 1.2s)
  useEffect(() => {
    if (!firebaseUser || !cloudProfile?.onboardingComplete || !hydratedCloudRef.current) {
      return;
    }
    const serialized = JSON.stringify(customization);
    if (serialized === lastCloudCustomJsonRef.current) {
      return;
    }
    if (customSyncTimeoutRef.current) {
      window.clearTimeout(customSyncTimeoutRef.current);
    }
    const uid = firebaseUser.uid;
    customSyncTimeoutRef.current = window.setTimeout(() => {
      lastCloudCustomJsonRef.current = serialized;
      void saveUserCustomizationToFirestore(uid, customization).catch((err) => {
        console.error('Customization cloud sync error:', err);
      });
    }, 1200);

    return () => {
      if (customSyncTimeoutRef.current) {
        window.clearTimeout(customSyncTimeoutRef.current);
      }
    };
  }, [firebaseUser, cloudProfile?.onboardingComplete, customization]);

  const handleUpdateCustomization = (patch: Partial<UserCustomization>) => {
    setCustomization((prev) => sanitizeCustomization({ ...prev, ...patch }));
  };

  const googlePhotoUrl = firebaseUser?.photoURL ?? null;
  const activePhotoUrl =
    photoSource === 'uploaded' && uploadedPhotoUrl
      ? uploadedPhotoUrl
      : photoSource === 'google' && googlePhotoUrl
      ? googlePhotoUrl
      : null;

  const handleUploadProfilePhoto = ({
    rawUrl,
    croppedUrl,
  }: {
    rawUrl: string;
    croppedUrl: string;
  }) => {
    const freshAdj = sanitizePfpAdjustments({
      ...pfpAdjustments,
      zoom: DEFAULT_PFP_ADJUSTMENTS.zoom,
      offsetX: DEFAULT_PFP_ADJUSTMENTS.offsetX,
      offsetY: DEFAULT_PFP_ADJUSTMENTS.offsetY,
      rotation: DEFAULT_PFP_ADJUSTMENTS.rotation,
      brightness: DEFAULT_PFP_ADJUSTMENTS.brightness,
      filter: DEFAULT_PFP_ADJUSTMENTS.filter,
    });
    setRawPhotoUrl(rawUrl);
    saveLocalRawProfilePhoto(rawUrl);
    setUploadedPhotoUrl(croppedUrl);
    saveLocalProfilePhoto(croppedUrl);
    setPfpAdjustments(freshAdj);
    saveLocalPfpAdjustments(freshAdj);
    setPhotoSource('uploaded');
    saveLocalPhotoSource('uploaded');
    setPfpEditorOpen(true);
  };

  const handleSaveAdjustedPhoto = ({
    rawUrl,
    croppedUrl,
    adjustments,
  }: {
    rawUrl: string;
    croppedUrl: string;
    adjustments: ProfilePictureAdjustments;
  }) => {
    const cleanAdj = sanitizePfpAdjustments(adjustments);
    setRawPhotoUrl(rawUrl);
    saveLocalRawProfilePhoto(rawUrl);
    setUploadedPhotoUrl(croppedUrl);
    saveLocalProfilePhoto(croppedUrl);
    setPfpAdjustments(cleanAdj);
    saveLocalPfpAdjustments(cleanAdj);
    setPhotoSource('uploaded');
    saveLocalPhotoSource('uploaded');
    setPfpEditorOpen(false);
  };

  const handleSaveAvatarAdjustments = ({
    adjustments,
    avatarPatch,
    source,
  }: {
    adjustments: ProfilePictureAdjustments;
    avatarPatch?: Partial<UserCustomization>;
    source: ProfilePhotoSource;
  }) => {
    const cleanAdj = sanitizePfpAdjustments(adjustments);
    setPfpAdjustments(cleanAdj);
    saveLocalPfpAdjustments(cleanAdj);
    if (avatarPatch) {
      handleUpdateCustomization(avatarPatch);
    }
    setPhotoSource(source);
    saveLocalPhotoSource(source);
    setPfpEditorOpen(false);
  };

  const handleSelectPhotoSource = (source: ProfilePhotoSource) => {
    setPhotoSource(source);
    saveLocalPhotoSource(source);
  };

  const handleRemoveUploadedPhoto = () => {
    setUploadedPhotoUrl(null);
    setRawPhotoUrl(null);
    saveLocalProfilePhoto(null);
    saveLocalRawProfilePhoto(null);
    setPhotoSource('avatar');
    saveLocalPhotoSource('avatar');
  };

  const handleToggleFriendsDiscoverable = (next: boolean) => {
    setFriendsDiscoverable(next);
    saveLocalFriendsDiscoverable(next);
  };

  useEffect(() => {
    if (firebaseUser && cloudProfile?.onboardingComplete) return;
    try {
      window.localStorage.setItem(LOCAL_CUSTOM_SETS_KEY, JSON.stringify(customSets.slice(0, 25)));
    } catch {
      // Ignore storage quota errors
    }
  }, [customSets, firebaseUser, cloudProfile?.onboardingComplete]);

  // Debounced Firestore public scholar profile sync for Friends directory (quota-efficient >= 1.5s)
  useEffect(() => {
    if (
      !firebaseUser ||
      !firebaseUser.emailVerified ||
      !cloudProfile?.onboardingComplete ||
      !hydratedCloudRef.current
    ) {
      return;
    }

    const completedCount = Object.values(progress.completedLessons).filter(Boolean).length;
    const normalizedGam = normalizeGamificationForToday(
      progress.gamification ?? DEFAULT_GAMIFICATION
    );
    const payload = {
      displayName: cloudProfile.displayName,
      gradeLevel: cloudProfile.gradeLevel,
      examSession: cloudProfile.examSession,
      customization,
      selectedCourseIds: cloudProfile.selectedCourseIds,
      xp: normalizedGam.xp,
      streakDays: normalizedGam.streakDays,
      completedLessonsCount: completedCount,
      discoverable: friendsDiscoverable,
    };

    const serialized = JSON.stringify({
      d: payload.displayName,
      g: payload.gradeLevel,
      e: payload.examSession,
      i: payload.customization.avatarIcon,
      c: payload.customization.avatarColor,
      b: payload.customization.bannerTheme,
      t: payload.customization.scholarTag,
      m: payload.customization.studyMotto,
      s: payload.selectedCourseIds,
      x: payload.xp,
      k: payload.streakDays,
      l: payload.completedLessonsCount,
      v: payload.discoverable,
    });

    if (serialized === lastPublicProfileJsonRef.current) {
      return;
    }

    if (publicProfileSyncTimeoutRef.current) {
      window.clearTimeout(publicProfileSyncTimeoutRef.current);
    }

    const uid = firebaseUser.uid;
    publicProfileSyncTimeoutRef.current = window.setTimeout(() => {
      lastPublicProfileJsonRef.current = serialized;
      void syncMyPublicProfile(uid, payload).catch((err) => {
        console.error('Public scholar card sync error:', err);
      });
    }, 1500);

    return () => {
      if (publicProfileSyncTimeoutRef.current) {
        window.clearTimeout(publicProfileSyncTimeoutRef.current);
      }
    };
  }, [firebaseUser, cloudProfile, customization, progress, friendsDiscoverable]);

  // Debounced Firestore progress sync (quota-efficient >= 1.2s)
  useEffect(() => {
    if (!firebaseUser || !cloudProfile?.onboardingComplete || !hydratedCloudRef.current) {
      return;
    }
    if (syncTimeoutRef.current) {
      window.clearTimeout(syncTimeoutRef.current);
    }
    const uid = firebaseUser.uid;
    syncTimeoutRef.current = window.setTimeout(() => {
      void saveStudyProgressToFirestore(uid, progress).catch((err) => {
        console.error('Progress cloud sync error:', err);
      });
    }, 1200);

    return () => {
      if (syncTimeoutRef.current) {
        window.clearTimeout(syncTimeoutRef.current);
      }
    };
  }, [firebaseUser, cloudProfile?.onboardingComplete, progress]);

  const activeProfile: OnboardingDraft | null = cloudProfile?.onboardingComplete
    ? {
        displayName: cloudProfile.displayName,
        gradeLevel: cloudProfile.gradeLevel,
        examSession: cloudProfile.examSession,
        targetScore: cloudProfile.targetScore,
        selectedCourseIds: cloudProfile.selectedCourseIds,
        hlCourseIds: cloudProfile.hlCourseIds,
      }
    : guestProfile;

  const formatFirebaseAuthError = (error: unknown): string => {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('operation-not-allowed')) {
      return 'Email/Password sign-in is not enabled yet in Firebase Console. Enable it under Authentication → Sign-in method → Email/Password.';
    }
    if (msg.includes('email-already-in-use')) {
      return 'An account with this email already exists. Switch to Sign In instead.';
    }
    if (msg.includes('invalid-credential') || msg.includes('wrong-password') || msg.includes('user-not-found')) {
      return 'Incorrect email or password. Please check your details or use Forgot password.';
    }
    if (msg.includes('weak-password')) {
      return 'Please choose a password with at least 6 characters.';
    }
    if (msg.includes('invalid-email')) {
      return 'Please enter a valid email address.';
    }
    if (msg.includes('too-many-requests')) {
      return 'Too many attempts. Please wait a moment and try again.';
    }
    if (msg.includes('popup-closed-by-user')) {
      return 'Sign-in popup was closed before finishing. Click the button to try again.';
    }
    if (msg.includes('popup-blocked')) {
      return 'Your browser blocked the sign-in popup. Please allow popups or use Email sign-in.';
    }
    return 'Authentication could not complete. Please try again.';
  };

  const handleGoogleAuth = async () => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signInWithGooglePopup();
      setInGuestOnboarding(false);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailSignUp = async (name: string, email: string, password: string) => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signUpWithEmail(name, email, password);
      setInGuestOnboarding(false);
      setAuthNotice('Verification email sent! Please check your inbox.');
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailSignIn = async (email: string, password: string) => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signInWithEmail(email, password);
      setInGuestOnboarding(false);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResetPassword = async (email: string) => {
    setAuthError(null);
    setAuthNotice(null);
    if (!email.trim()) {
      setAuthError('Enter your email address first, then click Forgot password.');
      return;
    }
    setAuthLoading(true);
    try {
      await sendPasswordReset(email);
      setAuthNotice(`Password reset link sent to ${email.trim()}.`);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCheckEmailVerified = async () => {
    if (!firebaseUser) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const verified = await refreshVerifiedUser(firebaseUser);
      if (verified) {
        setFirebaseUser(auth.currentUser);
        setEmailVerifiedTick((t) => t + 1);
      } else {
        setAuthError(
          'Your email is not verified yet. Please click the verification link in your inbox and try again.'
        );
      }
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await resendVerificationEmail(firebaseUser);
      setAuthNotice(`A fresh verification link was sent to ${firebaseUser.email}.`);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutAccount();
      setCloudProfile(null);
      setGuestProfile(null);
      setInGuestOnboarding(false);
      setEditingProfile(false);
      setAuthError(null);
      setAuthNotice(null);
      setActiveLessonSession(null);
      setActiveView('home');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const handleCompleteOnboarding = async (
    draft: OnboardingDraft & { customization?: UserCustomization },
    stayOnSettings = false
  ) => {
    const syncedPlannedSubjects = buildPlannedSubjectsFromDraft(draft);
    const updatedProgress: StudyProgressPayload = {
      ...progress,
      plannedSubjects: syncedPlannedSubjects,
    };
    const nextCustom = sanitizeCustomization(draft.customization ?? customization);
    setCustomization(nextCustom);

    if (firebaseUser) {
      setSavingOnboarding(true);
      try {
        const saved = await saveOnboardingWorkspace(
          firebaseUser,
          { ...draft, customization: nextCustom },
          updatedProgress,
          Boolean(cloudProfile)
        );
        lastCloudCustomJsonRef.current = JSON.stringify(nextCustom);
        setCloudProfile(saved);
        setProgress(updatedProgress);
        hydratedCloudRef.current = true;
        setEditingProfile(false);
        if (!saved.selectedCourseIds.includes(selectedSubjectId)) {
          setSelectedSubjectId(
            saved.selectedCourseIds.includes('chemistry')
              ? 'chemistry'
              : saved.selectedCourseIds[0]
          );
        }
        if (!stayOnSettings) {
          setActiveView('home');
        }
      } catch (error) {
        console.error('Onboarding save failed:', error);
        setAuthError('Could not save your profile to the cloud. Please try again.');
      } finally {
        setSavingOnboarding(false);
      }
      return;
    }

    // Local Guest Preview mode
    setGuestProfile(draft);
    setProgress(updatedProgress);
    setInGuestOnboarding(false);
    setEditingProfile(false);
    if (!draft.selectedCourseIds.includes(selectedSubjectId)) {
      setSelectedSubjectId(
        draft.selectedCourseIds.includes('chemistry') ? 'chemistry' : draft.selectedCourseIds[0]
      );
    }
    if (!stayOnSettings) {
      setActiveView('home');
    }
  };

  // Loading gate while verifying auth/profile
  if (!authReady || profileLoading) {
    return (
      <div className="min-h-screen bg-[#F6F8FC] flex items-center justify-center p-6">
        <div className="text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-3">IB Scholar</p>
          <p className="text-sm text-slate-500 mt-1">Getting your lessons ready...</p>
        </div>
      </div>
    );
  }

  // Gate 1: Starting Page (Sign In / Create Account) or Email Verification or Onboarding
  const needsAuthScreen = !firebaseUser && !guestProfile && !inGuestOnboarding;
  const needsEmailVerification = Boolean(
    firebaseUser && !firebaseUser.emailVerified && emailVerifiedTick >= 0
  );
  const needsOnboarding =
    editingProfile ||
    inGuestOnboarding ||
    (Boolean(firebaseUser) && !needsEmailVerification && !cloudProfile?.onboardingComplete);

  if (needsAuthScreen || needsEmailVerification || needsOnboarding) {
    const defaultDraft: OnboardingDraft = activeProfile ?? {
      displayName: firebaseUser?.displayName ?? '',
      gradeLevel: 'DP1 (Year 1)' as GradeLevel,
      examSession: 'May 2027' as ExamSession,
      targetScore: 39,
      selectedCourseIds: DEFAULT_SELECTED_COURSES,
      hlCourseIds: DEFAULT_HL_COURSES,
    };

    const screenMode = needsAuthScreen
      ? 'auth'
      : needsEmailVerification
      ? 'verify-email'
      : 'onboarding';

    return (
      <WelcomeOnboarding
        mode={screenMode}
        isEditingExisting={editingProfile}
        isSignedIn={Boolean(firebaseUser)}
        userEmail={firebaseUser?.email}
        initialDraft={defaultDraft}
        authLoading={authLoading}
        authError={authError}
        authNotice={authNotice}
        saving={savingOnboarding}
        onGoogleAuth={() => void handleGoogleAuth()}
        onEmailSignUp={(name, email, pw) => void handleEmailSignUp(name, email, pw)}
        onEmailSignIn={(email, pw) => void handleEmailSignIn(email, pw)}
        onResetPassword={(email) => void handleResetPassword(email)}
        onCheckEmailVerified={() => void handleCheckEmailVerified()}
        onResendVerification={() => void handleResendVerification()}
        onSignOut={() => void handleSignOut()}
        onContinueAsGuest={() => setInGuestOnboarding(true)}
        onCompleteOnboarding={(draft) => void handleCompleteOnboarding(draft)}
        onCancelEdit={editingProfile ? () => setEditingProfile(false) : undefined}
      />
    );
  }

  // ── Authenticated / Onboarded Archival Workspace ──
  const profile = activeProfile!;
  const completedLessonsCount = Object.values(progress.completedLessons).filter(Boolean).length;
  const masteredFlashcardsCount = FLASHCARDS.filter(
    (c) => progress.cardConfidence[c.id] === 'mastered'
  ).length;
  const answeredQuizCount = PRACTICE_QUESTIONS.filter(
    (q) => progress.quizAnswers[q.id] !== undefined
  ).length;
  const correctQuizCount = PRACTICE_QUESTIONS.filter(
    (q) => progress.quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAccuracy =
    answeredQuizCount > 0 ? Math.round((correctQuizCount / answeredQuizCount) * 100) : null;

  const diplomaEval = evaluateDiplomaEligibility(
    progress.plannedSubjects,
    progress.tokGrade,
    progress.eeGrade,
    progress.casComplete
  );
  const casVerifiedCount = CAS_OUTCOMES.filter((o) => progress.casOutcomes[o.id]).length;
  const eeCompletedCount = Object.values(progress.eeMilestones).filter(Boolean).length;
  const coreCompletedCount = eeCompletedCount + casVerifiedCount;
  const currentGamification = normalizeGamificationForToday(
    progress.gamification ?? DEFAULT_GAMIFICATION
  );
  const isPasswordAccount = Boolean(
    firebaseUser?.providerData?.some((p) => p.providerId === 'password')
  );

  const handleUpdateStudyPreferences = (patch: Partial<StudyPreferences>) => {
    setStudyPreferences((prev) => ({ ...prev, ...patch }));
  };

  const handleAwardLessonXp = (payload: LessonXpAwardPayload): BadgeDefinition[] => {
    const baseG = progress.gamification ?? DEFAULT_GAMIFICATION;
    const predictedLessons = completedLessonsCount + (payload.lessonCompleted ? 1 : 0);
    const { newlyUnlockedBadges } = applyXpEvent(baseG, {
      ...payload,
      completedLessonsCount: predictedLessons,
      masteredGlobalCardsCount: masteredFlashcardsCount,
      coreCompletedCount,
    });

    setProgress((prev) => {
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const prevMastered = FLASHCARDS.filter((c) => prev.cardConfidence[c.id] === 'mastered').length;
      const prevCore =
        Object.values(prev.eeMilestones).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => prev.casOutcomes[o.id]).length;
      const { nextState } = applyXpEvent(prev.gamification ?? DEFAULT_GAMIFICATION, {
        ...payload,
        completedLessonsCount: prevLessons,
        masteredGlobalCardsCount: prevMastered,
        coreCompletedCount: prevCore,
      });
      return { ...prev, gamification: nextState };
    });

    return newlyUnlockedBadges;
  };

  const handleChangeDailyGoal = (goal: DailyXpGoal) => {
    setProgress((prev) => ({
      ...prev,
      gamification: {
        ...normalizeGamificationForToday(prev.gamification ?? DEFAULT_GAMIFICATION),
        dailyXpGoal: goal,
      },
    }));
  };

  const handleClaimDailyQuest = (questId: string) => {
    setProgress((prev) => {
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const prevMastered = FLASHCARDS.filter((c) => prev.cardConfidence[c.id] === 'mastered').length;
      const prevCore =
        Object.values(prev.eeMilestones).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => prev.casOutcomes[o.id]).length;
      const { nextState } = claimDailyQuest(
        prev.gamification ?? DEFAULT_GAMIFICATION,
        questId,
        {
          completedLessonsCount: prevLessons,
          masteredGlobalCardsCount: prevMastered,
          coreCompletedCount: prevCore,
        }
      );
      return { ...prev, gamification: nextState };
    });
  };

  const handleToggleLesson = (lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: !prev.completedLessons[lessonId],
      },
    }));
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons[lessonId]) return prev;
      return {
        ...prev,
        completedLessons: {
          ...prev.completedLessons,
          [lessonId]: true,
        },
      };
    });
  };

  const handleToggleUnitLessons = (lessonIds: string[], markComplete: boolean) => {
    setProgress((prev) => {
      const nextLessons = { ...prev.completedLessons };
      for (const id of lessonIds) {
        nextLessons[id] = markComplete;
      }
      return { ...prev, completedLessons: nextLessons };
    });
  };

  const handleToggleEeMilestone = (id: string) => {
    setProgress((prev) => {
      const nextVal = !prev.eeMilestones[id];
      const nextEe = { ...prev.eeMilestones, [id]: nextVal };
      if (!nextVal) {
        return { ...prev, eeMilestones: nextEe };
      }
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const prevMastered = FLASHCARDS.filter((c) => prev.cardConfidence[c.id] === 'mastered').length;
      const nextCore =
        Object.values(nextEe).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => prev.casOutcomes[o.id]).length;
      const { nextState } = applyXpEvent(prev.gamification ?? DEFAULT_GAMIFICATION, {
        xpDelta: XP_REWARDS.coreMilestone,
        completedLessonsCount: prevLessons,
        masteredGlobalCardsCount: prevMastered,
        coreCompletedCount: nextCore,
      });
      return { ...prev, eeMilestones: nextEe, gamification: nextState };
    });
  };

  const handleToggleCasOutcome = (id: string) => {
    setProgress((prev) => {
      const nextVal = !prev.casOutcomes[id];
      const nextCas = { ...prev.casOutcomes, [id]: nextVal };
      if (!nextVal) {
        return { ...prev, casOutcomes: nextCas };
      }
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const prevMastered = FLASHCARDS.filter((c) => prev.cardConfidence[c.id] === 'mastered').length;
      const nextCore =
        Object.values(prev.eeMilestones).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => nextCas[o.id]).length;
      const { nextState } = applyXpEvent(prev.gamification ?? DEFAULT_GAMIFICATION, {
        xpDelta: XP_REWARDS.coreMilestone,
        completedLessonsCount: prevLessons,
        masteredGlobalCardsCount: prevMastered,
        coreCompletedCount: nextCore,
      });
      return { ...prev, casOutcomes: nextCas, gamification: nextState };
    });
  };

  const handleRateCard = (cardId: string, rating: CardConfidence) => {
    setProgress((prev) => {
      const wasMastered = prev.cardConfidence[cardId] === 'mastered';
      const nextCards = { ...prev.cardConfidence, [cardId]: rating };
      if (rating !== 'mastered' || wasMastered) {
        return { ...prev, cardConfidence: nextCards };
      }
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const nextMastered = FLASHCARDS.filter((c) => nextCards[c.id] === 'mastered').length;
      const prevCore =
        Object.values(prev.eeMilestones).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => prev.casOutcomes[o.id]).length;
      const { nextState } = applyXpEvent(prev.gamification ?? DEFAULT_GAMIFICATION, {
        xpDelta: XP_REWARDS.globalFlashcardMastered,
        completedLessonsCount: prevLessons,
        masteredGlobalCardsCount: nextMastered,
        coreCompletedCount: prevCore,
      });
      return { ...prev, cardConfidence: nextCards, gamification: nextState };
    });
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setProgress((prev) => {
      const alreadyAnswered = prev.quizAnswers[questionId] !== undefined;
      const nextQuiz = { ...prev.quizAnswers, [questionId]: optionIndex };
      const q = PRACTICE_QUESTIONS.find((item) => item.id === questionId);
      const isRight = Boolean(q && optionIndex === q.correctIndex);
      if (alreadyAnswered || !isRight) {
        return { ...prev, quizAnswers: nextQuiz };
      }
      const prevLessons = Object.values(prev.completedLessons).filter(Boolean).length;
      const prevMastered = FLASHCARDS.filter((c) => prev.cardConfidence[c.id] === 'mastered').length;
      const prevCore =
        Object.values(prev.eeMilestones).filter(Boolean).length +
        CAS_OUTCOMES.filter((o) => prev.casOutcomes[o.id]).length;
      const { nextState } = applyXpEvent(prev.gamification ?? DEFAULT_GAMIFICATION, {
        xpDelta: XP_REWARDS.paper1Correct,
        questionCorrect: true,
        completedLessonsCount: prevLessons,
        masteredGlobalCardsCount: prevMastered,
        coreCompletedCount: prevCore,
      });
      return { ...prev, quizAnswers: nextQuiz, gamification: nextState };
    });
  };

  const handleResetQuiz = () => {
    setProgress((prev) => ({ ...prev, quizAnswers: {} }));
  };

  const handleUpdateSubject = (id: string, patch: Partial<PlannedSubject>) => {
    setProgress((prev) => ({
      ...prev,
      plannedSubjects: prev.plannedSubjects.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleSelectCoreGrades = (tok: CoreGrade, ee: CoreGrade) => {
    setProgress((prev) => ({ ...prev, tokGrade: tok, eeGrade: ee }));
  };

  const handleSelectCourseFromSidebar = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setActiveView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWorkspaceView = (view: WorkspaceView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCustomStudySet = async (newSet: CustomStudySet) => {
    if (firebaseUser && cloudProfile?.onboardingComplete) {
      await saveCustomStudySetToFirestore(firebaseUser.uid, newSet);
    }
    setCustomSets((prev) => [newSet, ...prev.filter((s) => s.id !== newSet.id)].slice(0, 25));
  };

  const handleDeleteCustomStudySet = async (setId: string) => {
    if (firebaseUser && cloudProfile?.onboardingComplete) {
      await deleteCustomStudySetFromFirestore(firebaseUser.uid, setId);
    }
    setCustomSets((prev) => prev.filter((s) => s.id !== setId));
  };

  const selectedCourseLevel: 'HL' | 'SL' = profile.hlCourseIds.includes(selectedSubjectId)
    ? 'HL'
    : 'SL';

  // ── DEDICATED FULL-PAGE INTERACTIVE STEP-BY-STEP LESSON STUDIO ──
  if (activeLessonSession) {
    const lessonSubject =
      IB_SUBJECTS.find((s) => s.id === activeLessonSession.subjectId) || IB_SUBJECTS[0];
    const lessonLevel = activeLessonSession.level;
    const flattened: {
      topicId: string;
      topicCode: string;
      topicTitle: string;
      hlOnly?: boolean;
      subIndex: number;
      parentSubtopicTitle: string;
      microIndex: number;
      lessonId: string;
      title: string;
    }[] = [];

    const relevantTopics = lessonSubject.topics.filter((t) =>
      lessonLevel === 'HL' ? true : !t.hlOnly
    );
    for (const topic of relevantTopics) {
      topic.subtopics.forEach((subTitle, subIndex) => {
        const nested = getNestedLessonsForSubtopic(topic.id, subIndex).filter((m) =>
          lessonLevel === 'HL' ? true : !m.hlOnly
        );
        nested.forEach((micro) => {
          flattened.push({
            topicId: topic.id,
            topicCode: topic.code,
            topicTitle: topic.title,
            hlOnly: topic.hlOnly || micro.hlOnly,
            subIndex,
            parentSubtopicTitle: subTitle,
            microIndex: micro.microIndex,
            lessonId: micro.id,
            title: micro.title,
          });
        });
      });
    }

    const currentIdx = flattened.findIndex(
      (item) =>
        item.topicId === activeLessonSession.topicId &&
        item.subIndex === activeLessonSession.subIndex &&
        item.microIndex === activeLessonSession.microIndex
    );
    const activeEntry = currentIdx >= 0 ? flattened[currentIdx] : flattened[0];
    const activeMicroLesson = activeEntry
      ? getNestedLesson(activeEntry.topicId, activeEntry.subIndex, activeEntry.microIndex)
      : undefined;

    if (activeEntry && activeMicroLesson) {
      const siblings = getNestedLessonsForSubtopic(activeEntry.topicId, activeEntry.subIndex)
        .filter((m) => (lessonLevel === 'HL' ? true : !m.hlOnly))
        .map((m) => ({
          microIndex: m.microIndex,
          id: m.id,
          title: m.title,
          isCompleted: Boolean(progress.completedLessons[m.id]),
          hasLab: Boolean(m.interactiveLabId),
          hlOnly: m.hlOnly,
        }));

      const completedInCourse = flattened.filter(
        (item) => progress.completedLessons[item.lessonId]
      ).length;
      const prevEntry = currentIdx > 0 ? flattened[currentIdx - 1] : null;
      const nextEntry =
        currentIdx >= 0 && currentIdx < flattened.length - 1 ? flattened[currentIdx + 1] : null;

      const lessonTutorContext: TutorContext = {
        subjectName: `${lessonSubject.shortName} (${lessonLevel})`,
        unitTitle: `${activeEntry.topicCode} ${activeEntry.topicTitle}`,
        lessonTitle: activeMicroLesson.title,
        summary: activeMicroLesson.plainRecap.inOneSentence,
        keyTerms: activeMicroLesson.keyDefinitions
          .slice(0, 6)
          .map((d) => `${d.term}: ${d.definition}`),
        formulas: activeMicroLesson.formulasOrFrameworks
          .slice(0, 4)
          .map((f) => `${f.label}: ${f.expression}`),
      };

      return (
        <>
          <SubtopicLessonReader
            subjectId={lessonSubject.id}
            subjectName={lessonSubject.shortName}
            level={lessonLevel}
            unitCode={activeEntry.topicCode}
            unitTitle={activeEntry.topicTitle}
            parentSubtopicTitle={activeEntry.parentSubtopicTitle}
            isHlOnly={activeEntry.hlOnly}
            lesson={activeMicroLesson}
            initialMode={activeLessonSession.initialMode ?? 'hub'}
            siblingLessons={siblings}
            lessonPosition={(currentIdx >= 0 ? currentIdx : 0) + 1}
            totalCourseLessons={flattened.length}
            completedCourseLessonsCount={completedInCourse}
            isCompleted={Boolean(progress.completedLessons[activeMicroLesson.id])}
            gamification={currentGamification}
            preferences={studyPreferences}
            onAwardXp={handleAwardLessonXp}
            onMarkComplete={() => handleMarkLessonComplete(activeMicroLesson.id)}
            onToggleComplete={() => handleToggleLesson(activeMicroLesson.id)}
            onBackToSyllabus={() => {
              setSelectedSubjectId(lessonSubject.id);
              setActiveView('course');
              setActiveLessonSession(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            prevLesson={
              prevEntry
                ? {
                    topicId: prevEntry.topicId,
                    subIndex: prevEntry.subIndex,
                    microIndex: prevEntry.microIndex,
                    title: prevEntry.title,
                    parentSubtopicTitle: prevEntry.parentSubtopicTitle,
                  }
                : null
            }
            nextLesson={
              nextEntry
                ? {
                    topicId: nextEntry.topicId,
                    subIndex: nextEntry.subIndex,
                    microIndex: nextEntry.microIndex,
                    title: nextEntry.title,
                    parentSubtopicTitle: nextEntry.parentSubtopicTitle,
                  }
                : null
            }
            onSelectLesson={(topicId, subIndex, microIndex, mode) =>
              setActiveLessonSession({
                subjectId: lessonSubject.id,
                level: lessonLevel,
                topicId,
                subIndex,
                microIndex,
                initialMode: mode ?? 'hub',
              })
            }
            onAskTutor={(prompt, stageTitle) => openTutorChat(prompt, stageTitle)}
          />
          <StudyTutorChatbot
            context={lessonTutorContext}
            studentName={profile.displayName}
            isInsideLesson
            externalRequest={tutorRequest}
          />
        </>
      );
    }
  }

  const activeWorkspaceSubject = IB_SUBJECTS.find((s) => s.id === selectedSubjectId);
  const workspaceTutorContext: TutorContext | null =
    activeView === 'course' && activeWorkspaceSubject
      ? {
          subjectName: `${activeWorkspaceSubject.shortName} (${selectedCourseLevel})`,
          unitTitle: activeWorkspaceSubject.name,
        }
      : null;

  return (
    <div className="min-h-screen theme-canvas text-slate-900 flex">
      {/* Persistent Left Course & Studio Sidebar */}
      <CourseSidebar
        activeView={activeView}
        selectedSubjectId={selectedSubjectId}
        myCourseIds={profile.selectedCourseIds}
        hlCourseIds={profile.hlCourseIds}
        completedLessons={progress.completedLessons}
        gamification={currentGamification}
        customization={customization}
        profilePhotoUrl={activePhotoUrl}
        pfpAdjustments={pfpAdjustments}
        pendingFriendRequestsCount={pendingFriendRequestsCount}
        studentName={profile.displayName}
        gradeLevel={profile.gradeLevel}
        examSession={profile.examSession}
        targetScore={profile.targetScore}
        isSignedIn={Boolean(firebaseUser)}
        userEmail={firebaseUser?.email}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectView={handleSelectWorkspaceView}
        onSelectCourse={handleSelectCourseFromSidebar}
        onOpenProfileSetup={() => {
          setSettingsInitialTab('profile');
          handleSelectWorkspaceView('settings');
        }}
        onOpenQuickCustomize={() => setQuickCustomizeOpen(true)}
        onSignOut={() => void handleSignOut()}
        onSignInFromGuest={() => {
          setGuestProfile(null);
          setInGuestOnboarding(false);
          setEditingProfile(false);
        }}
      />

      {/* Right Main Content Column */}
      <div className="flex-1 lg:pl-64 min-w-0 flex flex-col min-h-screen theme-canvas">
        {/* Clean Minimal Top Bar */}
        <header className="sticky top-0 z-20 bg-white/92 backdrop-blur-md border-b border-slate-200/80 h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open course sidebar"
              className="lg:hidden p-2 -ml-1 rounded-xl text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Clean Global Lesson Search */}
            <div ref={searchContainerRef} className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={globalSearchQuery}
                onFocus={() => setGlobalSearchFocused(true)}
                onChange={(e) => {
                  setGlobalSearchQuery(e.target.value);
                  setGlobalSearchFocused(true);
                }}
                placeholder={`Search ${TOTAL_LESSONS_COUNT} IB lessons...`}
                aria-label="Search all IB lessons and topics"
                className="w-full pl-10 pr-10 py-2 text-sm bg-slate-50/90 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors"
              />
              {globalSearchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setGlobalSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-flex dojo-keycap absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                >
                  /
                </kbd>
              )}

              {globalSearchFocused && globalSearchQuery.trim().length > 0 && (() => {
                const q = globalSearchQuery.trim().toLowerCase();
                const enrolledSet = new Set(profile.selectedCourseIds);
                const matches = allSearchableLessons
                  .filter((entry) => entry.searchBlob.includes(q))
                  .sort((a, b) => {
                    const aEnrolled = enrolledSet.has(a.subjectId) ? 0 : 1;
                    const bEnrolled = enrolledSet.has(b.subjectId) ? 0 : 1;
                    if (aEnrolled !== bEnrolled) return aEnrolled - bEnrolled;
                    const aTitleMatch = a.title.toLowerCase().includes(q) ? 0 : 1;
                    const bTitleMatch = b.title.toLowerCase().includes(q) ? 0 : 1;
                    return aTitleMatch - bTitleMatch;
                  });
                const topMatches = matches.slice(0, 8);

                return (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-40">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
                      <span className="font-bold text-indigo-700 tabular-nums">
                        {matches.length} {matches.length === 1 ? 'lesson' : 'lessons'} found
                      </span>
                      <span>Click any lesson to open its hub</span>
                    </div>

                    {topMatches.length === 0 ? (
                      <div className="px-4 py-5 text-xs text-slate-600">
                        No IB lessons matched &ldquo;{globalSearchQuery}&rdquo;. Try a topic like
                        &ldquo;moles&rdquo;, &ldquo;elasticity&rdquo;, or &ldquo;cell&rdquo;.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                        {topMatches.map((item) => {
                          const isDone = Boolean(progress.completedLessons[item.lessonId]);
                          const itemLevel: 'HL' | 'SL' = profile.hlCourseIds.includes(
                            item.subjectId
                          )
                            ? 'HL'
                            : 'SL';
                          return (
                            <div
                              key={item.lessonId}
                              className="px-4 py-3 hover:bg-indigo-50/60 transition-colors flex items-center justify-between gap-3"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedSubjectId(item.subjectId);
                                  setActiveLessonSession({
                                    subjectId: item.subjectId,
                                    level: item.hlOnly ? 'HL' : itemLevel,
                                    topicId: item.topicId,
                                    subIndex: item.subIndex,
                                    microIndex: item.microIndex,
                                  });
                                  setGlobalSearchQuery('');
                                  setGlobalSearchFocused(false);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="min-w-0 flex-1 text-left cursor-pointer group"
                              >
                                <p className="text-xs font-semibold text-slate-500 truncate">
                                  {item.subjectShortName} · {item.topicCode} ·{' '}
                                  {item.parentSubtopicTitle}
                                </p>
                                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 truncate mt-0.5">
                                  {item.title}
                                  {item.hlOnly ? (
                                    <span className="text-xs font-semibold text-indigo-600">
                                      {' '}
                                      · HL
                                    </span>
                                  ) : null}
                                </p>
                              </button>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSubjectId(item.subjectId);
                                    setActiveLessonSession({
                                      subjectId: item.subjectId,
                                      level: item.hlOnly ? 'HL' : itemLevel,
                                      topicId: item.topicId,
                                      subIndex: item.subIndex,
                                      microIndex: item.microIndex,
                                      initialMode: 'cheatsheet',
                                    });
                                    setGlobalSearchQuery('');
                                    setGlobalSearchFocused(false);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  className="text-xs font-bold text-teal-700 hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  Cheatsheet
                                </button>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSubjectId(item.subjectId);
                                    setActiveLessonSession({
                                      subjectId: item.subjectId,
                                      level: item.hlOnly ? 'HL' : itemLevel,
                                      topicId: item.topicId,
                                      subIndex: item.subIndex,
                                      microIndex: item.microIndex,
                                    });
                                    setGlobalSearchQuery('');
                                    setGlobalSearchFocused(false);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  {isDone ? 'Review' : 'Start'}
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectWorkspaceView('achievements')}
              aria-label="Open study streak and daily XP quests"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:opacity-80 transition-opacity tabular-nums cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="font-bold text-slate-900">{currentGamification.streakDays}d</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
                {currentGamification.todayXp}/{currentGamification.dailyXpGoal} XP
              </span>
            </button>

            <button
              type="button"
              onClick={() => setQuickCustomizeOpen(true)}
              aria-label="Customize webpage theme and appearance"
              title="Customize webpage"
              className="dojo-btn-soft p-2 text-xs shrink-0"
            >
              <Palette className="w-4 h-4 theme-accent-text" />
            </button>

            <button
              type="button"
              onClick={() => openTutorChat()}
              className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 theme-accent-text" />
              Ask Tutor
            </button>

            <button
              type="button"
              onClick={() =>
                handleSelectWorkspaceView(activeView === 'exam-prep' ? 'home' : 'exam-prep')
              }
              className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0"
            >
              {activeView === 'exam-prep' ? 'Home' : 'Practice'}
            </button>

            <TopRightProfileMenu
              displayName={profile.displayName}
              userEmail={firebaseUser?.email ?? null}
              isSignedIn={Boolean(firebaseUser)}
              customization={customization}
              activePhotoUrl={activePhotoUrl}
              uploadedPhotoUrl={uploadedPhotoUrl}
              googlePhotoUrl={googlePhotoUrl}
              photoSource={photoSource}
              pfpAdjustments={pfpAdjustments}
              onUploadPhoto={handleUploadProfilePhoto}
              onSelectPhotoSource={handleSelectPhotoSource}
              onRemoveUploadedPhoto={handleRemoveUploadedPhoto}
              onUpdateCustomization={handleUpdateCustomization}
              onOpenPfpEditor={() => setPfpEditorOpen(true)}
              onOpenFriends={() => handleSelectWorkspaceView('friends')}
              onOpenProfileStudio={() => {
                setSettingsInitialTab('profile');
                handleSelectWorkspaceView('settings');
              }}
              onOpenCustomizeDrawer={() => setQuickCustomizeOpen(true)}
              onSignOut={() => void handleSignOut()}
              onSignIn={() => {
                setGuestProfile(null);
                setInGuestOnboarding(false);
                setEditingProfile(false);
              }}
            />
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 md:py-10">
          {/* ── VIEW 1: DEDICATED HOME SCREEN ── */}
          {activeView === 'home' && (
            <HomeDashboard
              studentName={profile.displayName}
              gradeLevel={profile.gradeLevel}
              examSession={profile.examSession}
              targetScore={profile.targetScore}
              selectedCourseIds={profile.selectedCourseIds}
              hlCourseIds={profile.hlCourseIds}
              completedLessons={progress.completedLessons}
              completedLessonsCount={completedLessonsCount}
              masteredFlashcardsCount={masteredFlashcardsCount}
              answeredQuizCount={answeredQuizCount}
              quizAccuracy={quizAccuracy}
              projectedScore={diplomaEval.totalScore}
              diplomaEligible={diplomaEval.eligible}
              casVerifiedCount={casVerifiedCount}
              customSetsCount={customSets.length}
              gamification={currentGamification}
              customization={customization}
              profilePhotoUrl={activePhotoUrl}
              pfpAdjustments={pfpAdjustments}
              onStartLesson={(session) => {
                setActiveLessonSession(session);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectCourse={handleSelectCourseFromSidebar}
              onSelectView={handleSelectWorkspaceView}
              onClaimQuest={handleClaimDailyQuest}
              onOpenQuickCustomize={() => setQuickCustomizeOpen(true)}
            />
          )}

          {/* ── VIEW 1-F: STUDY FRIENDS & ACCOUNTABILITY CIRCLE ── */}
          {activeView === 'friends' && (
            <FriendsPage
              isSignedIn={Boolean(firebaseUser && cloudProfile?.onboardingComplete)}
              currentUid={firebaseUser?.uid ?? null}
              displayName={profile.displayName}
              gradeLevel={profile.gradeLevel}
              examSession={profile.examSession}
              selectedCourseIds={profile.selectedCourseIds}
              totalXp={currentGamification.xp}
              streakDays={currentGamification.streakDays}
              completedLessonsCount={completedLessonsCount}
              customization={customization}
              activePhotoUrl={activePhotoUrl}
              pfpAdjustments={pfpAdjustments}
              discoverable={friendsDiscoverable}
              onToggleDiscoverable={handleToggleFriendsDiscoverable}
              onOpenPfpEditor={() => setPfpEditorOpen(true)}
              onSignIn={() => {
                setGuestProfile(null);
                setInGuestOnboarding(false);
                setEditingProfile(false);
              }}
              onPendingCountChange={setPendingFriendRequestsCount}
            />
          )}

          {/* ── VIEW 1A: SUBTOPIC CHEATSHEETS VAULT ── */}
          {activeView === 'cheatsheets' && (
            <CheatsheetLibrary
              myCourseIds={profile.selectedCourseIds}
              hlCourseIds={profile.hlCourseIds}
              initialSubjectId={selectedSubjectId}
              completedLessons={progress.completedLessons}
              onStartLesson={(session) => {
                setActiveLessonSession(session);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAskTutor={(prompt, stageTitle) => openTutorChat(prompt, stageTitle)}
            />
          )}

          {/* ── VIEW 1B: UPLOAD & GENERATE STUDY STUDIO ── */}
          {activeView === 'upload-studio' && (
            <StudyUploadStudio
              customSets={customSets}
              isSignedIn={Boolean(firebaseUser && cloudProfile?.onboardingComplete)}
              onSaveStudySet={handleSaveCustomStudySet}
              onDeleteStudySet={handleDeleteCustomStudySet}
              onAwardXp={(xpDelta) => {
                handleAwardLessonXp({ xpDelta });
              }}
            />
          )}

          {/* ── VIEW 2: SELECTED COURSE WORKSPACE (3-LEVEL SYLLABUS & LESSONS) ── */}
          {activeView === 'course' && (
            <SyllabusExplorer
              selectedSubjectId={selectedSubjectId}
              defaultLevel={selectedCourseLevel}
              completedLessons={progress.completedLessons}
              onToggleLesson={handleToggleLesson}
              onToggleUnitLessons={handleToggleUnitLessons}
              onStartLesson={(session) => {
                setActiveLessonSession(session);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* ── VIEW 2B: QUESTS, STREAKS & SCHOLAR BADGES ── */}
          {activeView === 'achievements' && (
            <GamificationHub
              gamification={currentGamification}
              completedLessonsCount={completedLessonsCount}
              masteredGlobalCardsCount={masteredFlashcardsCount}
              coreCompletedCount={coreCompletedCount}
              onChangeDailyGoal={handleChangeDailyGoal}
              onClaimQuest={handleClaimDailyQuest}
            />
          )}

          {/* ── VIEW 3: DP CORE WORKBENCH ── */}
          {activeView === 'core' && (
            <DpCoreWorkbench
              eeMilestones={progress.eeMilestones}
              onToggleEeMilestone={handleToggleEeMilestone}
              casOutcomes={progress.casOutcomes}
              onToggleCasOutcome={handleToggleCasOutcome}
              tokGrade={progress.tokGrade}
              eeGrade={progress.eeGrade}
              onSelectCoreGrades={handleSelectCoreGrades}
            />
          )}

          {/* ── VIEW 4: FLASHCARDS & COMMAND TERMS ── */}
          {activeView === 'flashcards' && (
            <FlashcardsAndTerms
              cardConfidence={progress.cardConfidence}
              onRateCard={handleRateCard}
            />
          )}

          {/* ── VIEW 5: PAPER 1 PRACTICE EXAM ── */}
          {activeView === 'exam-prep' && (
            <PracticeExam
              answers={progress.quizAnswers}
              onSelectAnswer={handleSelectQuizAnswer}
              onResetAnswers={handleResetQuiz}
            />
          )}

          {/* ── VIEW 6: 45-POINT SCORE PLANNER ── */}
          {activeView === 'score-planner' && (
            <DiplomaScorePlanner
              subjects={progress.plannedSubjects}
              onUpdateSubject={handleUpdateSubject}
              tokGrade={progress.tokGrade}
              eeGrade={progress.eeGrade}
              onSelectCoreGrades={handleSelectCoreGrades}
              casComplete={progress.casComplete}
              onToggleCasComplete={() =>
                setProgress((prev) => ({ ...prev, casComplete: !prev.casComplete }))
              }
            />
          )}

          {/* ── VIEW 7: PROFILE & WEBPAGE CUSTOMIZATION STUDIO ── */}
          {activeView === 'settings' && (
            <ProfileSettings
              profile={cloudProfile}
              isSignedIn={Boolean(firebaseUser)}
              userEmail={firebaseUser?.email ?? null}
              initialTab={settingsInitialTab}
              displayName={profile.displayName}
              gradeLevel={profile.gradeLevel}
              examSession={profile.examSession}
              targetScore={profile.targetScore}
              selectedCourseIds={profile.selectedCourseIds}
              hlCourseIds={profile.hlCourseIds}
              studyPrefs={studyPreferences}
              dailyXpGoal={currentGamification.dailyXpGoal}
              customization={customization}
              activePhotoUrl={activePhotoUrl}
              uploadedPhotoUrl={uploadedPhotoUrl}
              googlePhotoUrl={googlePhotoUrl}
              photoSource={photoSource}
              pfpAdjustments={pfpAdjustments}
              onUploadPhoto={handleUploadProfilePhoto}
              onSelectPhotoSource={handleSelectPhotoSource}
              onRemoveUploadedPhoto={handleRemoveUploadedPhoto}
              onOpenPfpEditor={() => setPfpEditorOpen(true)}
              completedLessonsCount={completedLessonsCount}
              masteredCardsCount={masteredFlashcardsCount}
              streakDays={currentGamification.streakDays}
              totalXp={currentGamification.xp}
              onUpdateStudyPrefs={handleUpdateStudyPreferences}
              onChangeDailyGoal={handleChangeDailyGoal}
              onUpdateCustomization={handleUpdateCustomization}
              onSaveProfile={(payload) => handleCompleteOnboarding(payload, true)}
              onOpenAuthModal={() => {
                setGuestProfile(null);
                setInGuestOnboarding(false);
                setEditingProfile(false);
              }}
              onSignOut={() => void handleSignOut()}
              onResetProgress={() =>
                setProgress({
                  ...DEFAULT_PROGRESS,
                  plannedSubjects: buildPlannedSubjectsFromDraft(profile),
                })
              }
            />
          )}
        </main>

        {/* Quiet Clean Footer */}
        <footer className="border-t border-slate-200/80 mt-10 bg-white/60">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              {customization.workspaceTitle.trim() || 'IB Scholar'} · Independent IB Diploma Programme
              study workspace. Always verify official deadlines with your school&apos;s IB Coordinator.
            </p>
            <button
              type="button"
              onClick={() => setProgress(DEFAULT_PROGRESS)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          </div>
        </footer>
      </div>

      <QuickCustomizeDrawer
        open={quickCustomizeOpen}
        onClose={() => setQuickCustomizeOpen(false)}
        customization={customization}
        onUpdateCustomization={handleUpdateCustomization}
        onOpenFullStudio={() => {
          setSettingsInitialTab('webpage');
          handleSelectWorkspaceView('settings');
        }}
      />

      <ProfilePictureEditorModal
        open={pfpEditorOpen}
        onClose={() => setPfpEditorOpen(false)}
        displayName={profile.displayName}
        customization={customization}
        rawPhotoUrl={rawPhotoUrl}
        googlePhotoUrl={googlePhotoUrl}
        photoSource={photoSource}
        adjustments={pfpAdjustments}
        onSaveAdjustedPhoto={handleSaveAdjustedPhoto}
        onSaveAvatarAdjustments={handleSaveAvatarAdjustments}
        onRemoveUploadedPhoto={handleRemoveUploadedPhoto}
      />

      <StudyTutorChatbot
        context={workspaceTutorContext}
        studentName={profile.displayName}
        externalRequest={tutorRequest}
      />
    </div>
  );
}
