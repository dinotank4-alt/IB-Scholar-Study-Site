import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  Flame,
  Heart,
  LogIn,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import type { ExamSession, GradeLevel } from '../lib/firebase';
import { getBannerSpec, type UserCustomization } from '../lib/customization';
import type { ProfilePictureAdjustments } from '../lib/profilePhoto';
import {
  STUDY_CHEER_PRESETS,
  fetchDiscoverableScholars,
  fetchMyFriendshipsWithProfiles,
  findScholarByFriendCode,
  generateFriendCodeForUid,
  normalizeFriendCodeInput,
  removeFriendship,
  respondToFriendRequest,
  sendFriendRequest,
  sendStudyCheer,
  type FriendWithProfile,
  type PublicScholarProfile,
} from '../lib/friends';
import { ProfileAvatar } from './ProfileAvatar';

type FriendsTab = 'friends' | 'requests' | 'discover' | 'leaderboard';

interface FriendsPageProps {
  isSignedIn: boolean;
  currentUid: string | null;
  displayName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  selectedCourseIds: string[];
  totalXp: number;
  streakDays: number;
  completedLessonsCount: number;
  customization: UserCustomization;
  activePhotoUrl: string | null;
  pfpAdjustments: ProfilePictureAdjustments;
  discoverable: boolean;
  onToggleDiscoverable: (next: boolean) => void;
  onOpenPfpEditor: () => void;
  onSignIn: () => void;
  onPendingCountChange?: (incomingCount: number) => void;
}

const SUBJECT_SHORT_MAP = new Map(IB_SUBJECTS.map((s) => [s.id, s.shortName]));

function getSharedCourseLabels(myCourseIds: string[], otherCourseIds: string[]): string[] {
  const mySet = new Set(myCourseIds);
  return otherCourseIds
    .filter((id) => mySet.has(id))
    .map((id) => SUBJECT_SHORT_MAP.get(id) ?? id);
}

export function FriendsPage({
  isSignedIn,
  currentUid,
  displayName,
  gradeLevel,
  examSession,
  selectedCourseIds,
  totalXp,
  streakDays,
  completedLessonsCount,
  customization,
  activePhotoUrl,
  pfpAdjustments,
  discoverable,
  onToggleDiscoverable,
  onOpenPfpEditor,
  onSignIn,
  onPendingCountChange,
}: FriendsPageProps) {
  const [activeTab, setActiveTab] = useState<FriendsTab>('friends');
  const [friendships, setFriendships] = useState<FriendWithProfile[]>([]);
  const [directory, setDirectory] = useState<PublicScholarProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const [codeInput, setCodeInput] = useState('');
  const [addingByCode, setAddingByCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const [discoverQuery, setDiscoverQuery] = useState('');
  const [sharedCoursesOnly, setSharedCoursesOnly] = useState(false);
  const [leaderboardSort, setLeaderboardSort] = useState<'xp' | 'streak'>('xp');

  const [busyId, setBusyId] = useState<string | null>(null);
  const [cheerTargetId, setCheerTargetId] = useState<string | null>(null);
  const [cheerNote, setCheerNote] = useState(STUDY_CHEER_PRESETS[0]);
  const [confirmUnfriendId, setConfirmUnfriendId] = useState<string | null>(null);

  const myFriendCode = useMemo(
    () => generateFriendCodeForUid(currentUid ?? displayName),
    [currentUid, displayName]
  );

  const bannerSpec = getBannerSpec(customization.bannerTheme);

  const loadFriendsData = useCallback(async () => {
    if (!isSignedIn || !currentUid) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const [myFriendRows, discoverableList] = await Promise.all([
        fetchMyFriendshipsWithProfiles(currentUid),
        fetchDiscoverableScholars(currentUid),
      ]);
      setFriendships(myFriendRows);
      setDirectory(discoverableList);
    } catch (err) {
      console.error('Failed loading friends workspace:', err);
      setErrorMsg('Could not load your study circle right now. Please try refreshing.');
    } finally {
      setLoading(false);
    }
  }, [isSignedIn, currentUid]);

  useEffect(() => {
    void loadFriendsData();
  }, [loadFriendsData]);

  const acceptedFriends = useMemo(
    () => friendships.filter((item) => item.friendship.status === 'accepted'),
    [friendships]
  );

  const incomingRequests = useMemo(
    () =>
      friendships.filter(
        (item) => item.friendship.status === 'pending' && item.friendship.recipientUid === currentUid
      ),
    [friendships, currentUid]
  );

  const outgoingRequests = useMemo(
    () =>
      friendships.filter(
        (item) => item.friendship.status === 'pending' && item.friendship.requesterUid === currentUid
      ),
    [friendships, currentUid]
  );

  useEffect(() => {
    onPendingCountChange?.(incomingRequests.length);
  }, [incomingRequests.length, onPendingCountChange]);

  const relationshipByUid = useMemo(() => {
    const map = new Map<string, FriendWithProfile>();
    for (const row of friendships) {
      map.set(row.otherUid, row);
    }
    return map;
  }, [friendships]);

  const filteredDirectory = useMemo(() => {
    const q = discoverQuery.trim().toLowerCase();
    return directory
      .map((scholar) => ({
        scholar,
        sharedLabels: getSharedCourseLabels(selectedCourseIds, scholar.selectedCourseIds),
      }))
      .filter(({ scholar, sharedLabels }) => {
        if (sharedCoursesOnly && sharedLabels.length === 0) return false;
        if (!q) return true;
        return (
          scholar.displayName.toLowerCase().includes(q) ||
          scholar.friendCode.toLowerCase().includes(q) ||
          scholar.scholarTag.toLowerCase().includes(q) ||
          scholar.examSession.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (b.sharedLabels.length !== a.sharedLabels.length) {
          return b.sharedLabels.length - a.sharedLabels.length;
        }
        return b.scholar.xp - a.scholar.xp;
      });
  }, [directory, discoverQuery, sharedCoursesOnly, selectedCourseIds]);

  const leaderboardEntries = useMemo(() => {
    const entries: {
      uid: string;
      isMe: boolean;
      displayName: string;
      gradeLevel: GradeLevel;
      examSession: ExamSession;
      scholarTag: string;
      avatarIcon: UserCustomization['avatarIcon'];
      avatarColor: UserCustomization['avatarColor'];
      photoUrl: string | null;
      xp: number;
      streakDays: number;
      completedLessonsCount: number;
    }[] = [
      {
        uid: currentUid ?? 'me',
        isMe: true,
        displayName,
        gradeLevel,
        examSession,
        scholarTag: customization.scholarTag,
        avatarIcon: customization.avatarIcon,
        avatarColor: customization.avatarColor,
        photoUrl: activePhotoUrl,
        xp: totalXp,
        streakDays,
        completedLessonsCount,
      },
    ];

    for (const row of acceptedFriends) {
      entries.push({
        uid: row.otherUid,
        isMe: false,
        displayName: row.profile?.displayName ?? 'IB Classmate',
        gradeLevel: row.profile?.gradeLevel ?? 'DP1 (Year 1)',
        examSession: row.profile?.examSession ?? 'May 2027',
        scholarTag: row.profile?.scholarTag ?? '',
        avatarIcon: row.profile?.avatarIcon ?? 'initials',
        avatarColor: row.profile?.avatarColor ?? 'indigo',
        photoUrl: null,
        xp: row.profile?.xp ?? 0,
        streakDays: row.profile?.streakDays ?? 0,
        completedLessonsCount: row.profile?.completedLessonsCount ?? 0,
      });
    }

    return entries.sort((a, b) => {
      if (leaderboardSort === 'streak') {
        if (b.streakDays !== a.streakDays) return b.streakDays - a.streakDays;
        return b.xp - a.xp;
      }
      if (b.xp !== a.xp) return b.xp - a.xp;
      return b.streakDays - a.streakDays;
    });
  }, [
    currentUid,
    displayName,
    gradeLevel,
    examSession,
    customization,
    activePhotoUrl,
    totalXp,
    streakDays,
    completedLessonsCount,
    acceptedFriends,
    leaderboardSort,
  ]);

  const handleCopyFriendCode = async () => {
    try {
      await navigator.clipboard.writeText(myFriendCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setNoticeMsg(`Your friend code is ${myFriendCode}`);
    }
  };

  const handleAddByCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUid) return;
    setErrorMsg(null);
    setNoticeMsg(null);

    const normalized = normalizeFriendCodeInput(codeInput);
    if (!/^IB-[A-Z0-9]{6}$/.test(normalized)) {
      setErrorMsg('Enter a valid 6-character code like IB-4K9P2X.');
      return;
    }
    if (normalized === myFriendCode) {
      setErrorMsg('That is your own friend code! Share it with a classmate so they can add you.');
      return;
    }

    setAddingByCode(true);
    try {
      const target = await findScholarByFriendCode(normalized);
      if (!target) {
        setErrorMsg(
          `No discoverable classmate matched ${normalized}. Make sure they signed in and enabled classmate discovery.`
        );
        return;
      }
      const outcome = await sendFriendRequest(currentUid, target.uid);
      if (outcome === 'already-friends') {
        setNoticeMsg(`You and ${target.displayName} are already study friends.`);
      } else if (outcome === 'already-pending') {
        setNoticeMsg(`You already sent a friend request to ${target.displayName}.`);
      } else if (outcome === 'accepted-incoming') {
        setNoticeMsg(`Connected! You and ${target.displayName} are now study friends.`);
      } else {
        setNoticeMsg(`Friend request sent to ${target.displayName} (${target.friendCode}).`);
      }
      setCodeInput('');
      await loadFriendsData();
    } catch (err) {
      console.error('Add friend by code failed:', err);
      setErrorMsg('Could not send the friend request right now. Please try again.');
    } finally {
      setAddingByCode(false);
    }
  };

  const handleSendRequestToUid = async (scholar: PublicScholarProfile) => {
    if (!currentUid) return;
    setErrorMsg(null);
    setNoticeMsg(null);
    setBusyId(scholar.uid);
    try {
      const outcome = await sendFriendRequest(currentUid, scholar.uid);
      if (outcome === 'accepted-incoming') {
        setNoticeMsg(`Connected! You and ${scholar.displayName} are now study friends.`);
      } else if (outcome === 'sent') {
        setNoticeMsg(`Friend request sent to ${scholar.displayName}.`);
      } else if (outcome === 'already-friends') {
        setNoticeMsg(`You and ${scholar.displayName} are already friends.`);
      } else {
        setNoticeMsg(`Request to ${scholar.displayName} is already pending.`);
      }
      await loadFriendsData();
    } catch (err) {
      console.error('Send request failed:', err);
      setErrorMsg('Could not send friend request right now.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRespondRequest = async (
    friendshipId: string,
    status: 'accepted' | 'declined',
    otherName: string
  ) => {
    setErrorMsg(null);
    setNoticeMsg(null);
    setBusyId(friendshipId);
    try {
      await respondToFriendRequest(friendshipId, status);
      setNoticeMsg(
        status === 'accepted'
          ? `You and ${otherName} are now study friends!`
          : `Declined request from ${otherName}.`
      );
      await loadFriendsData();
    } catch (err) {
      console.error('Respond to request failed:', err);
      setErrorMsg('Could not update that friend request right now.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveFriendship = async (friendshipId: string, label: string) => {
    setErrorMsg(null);
    setNoticeMsg(null);
    setBusyId(friendshipId);
    try {
      await removeFriendship(friendshipId);
      setConfirmUnfriendId(null);
      setNoticeMsg(label);
      await loadFriendsData();
    } catch (err) {
      console.error('Remove friendship failed:', err);
      setErrorMsg('Could not update your friends list right now.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSendCheer = async (friendshipId: string, friendName: string) => {
    if (!currentUid) return;
    setErrorMsg(null);
    setNoticeMsg(null);
    setBusyId(friendshipId);
    try {
      await sendStudyCheer(friendshipId, currentUid, cheerNote);
      setCheerTargetId(null);
      setNoticeMsg(`Sent a Study Cheer to ${friendName}!`);
      await loadFriendsData();
    } catch (err) {
      console.error('Send study cheer failed:', err);
      setErrorMsg('Could not send your cheer right now.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6 pb-14 max-w-5xl mx-auto">
      {/* 1. Your Scholar Card Masthead */}
      <section className="dojo-card overflow-hidden">
        <div
          className={`bg-gradient-to-r ${bannerSpec.gradientClass} px-6 sm:px-8 pt-5 pb-11 text-white flex flex-wrap items-center justify-between gap-3`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/85">
              IB Study Circle · Friends &amp; Accountability
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
              Study Friends
            </h1>
          </div>

          {isSignedIn && (
            <button
              type="button"
              onClick={() => void loadFriendsData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white cursor-pointer transition-colors whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Syncing...' : 'Refresh'}
            </button>
          )}
        </div>

        <div className="px-6 sm:px-8 pb-6 -mt-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex items-end gap-4 min-w-0">
              <button
                type="button"
                onClick={onOpenPfpEditor}
                title="Adjust your profile picture"
                className="group relative p-1 rounded-full bg-white shadow-md shrink-0 cursor-pointer"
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
                <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <SlidersHorizontal className="w-3 h-3" />
                </span>
              </button>

              <div className="min-w-0 pb-0.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h2 className="text-xl font-extrabold text-slate-900 truncate">{displayName}</h2>
                  {customization.scholarTag.trim() && (
                    <span className="text-xs font-bold theme-accent-text">
                      · {customization.scholarTag.trim()}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {gradeLevel} · {examSession} · {totalXp.toLocaleString()} XP · {streakDays}d
                  streak · {completedLessonsCount} lessons
                </p>
                {customization.studyMotto.trim() && (
                  <p className="text-xs text-slate-500 italic mt-0.5 truncate">
                    “{customization.studyMotto.trim()}”
                  </p>
                )}
              </div>
            </div>

            {/* Shareable Friend Code + Discovery Switch */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Your Friend Code
                  </p>
                  <p className="text-sm font-extrabold tracking-wider text-slate-900 font-mono tabular-nums">
                    {myFriendCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyFriendCode()}
                  className="dojo-btn-soft px-2.5 py-1.5 text-xs whitespace-nowrap"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {isSignedIn && (
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800">Discoverable</p>
                    <p className="text-[10px] text-slate-500">
                      {discoverable ? 'Classmates can find you' : 'Hidden from search'}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={discoverable}
                    aria-label="Allow classmates to find my scholar card"
                    onClick={() => onToggleDiscoverable(!discoverable)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                      discoverable ? 'theme-accent-bg' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        discoverable ? 'translate-x-4.5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Guest Mode Prompt (Real Accounts Only — Zero Mock Friends) */}
      {!isSignedIn ? (
        <section className="dojo-card p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl theme-accent-soft mx-auto flex items-center justify-center">
            <Users className="w-6 h-6 theme-accent-text" />
          </div>
          <div className="max-w-lg mx-auto space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              Sign in to connect with IB classmates
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your Friend Code and Study Circle sync through your cloud account so you can add real
              classmates by code, compare XP and study streaks, and send quick Study Cheers before
              mock exams.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <UserPlus className="w-4 h-4 theme-accent-text" />
              Add friends by code
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500" />
              Send Study Cheers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              Friendly XP &amp; Streak Leaderboard
            </span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={onSignIn}
              className="dojo-btn-primary px-6 py-2.5 text-sm whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              Sign In to Unlock Friends
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* 3. Add Friend by Code Bar */}
          <section className="dojo-card p-5 space-y-3">
            <form
              onSubmit={(e) => void handleAddByCode(e)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <div className="flex-1 min-w-0">
                <label htmlFor="friend-code-input" className="sr-only">
                  Add a classmate by Friend Code
                </label>
                <div className="relative">
                  <UserPlus className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="friend-code-input"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase().slice(0, 12))}
                    placeholder="Enter a classmate's Friend Code (e.g. IB-4K9P2X)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-slate-900 focus:outline-none text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={addingByCode || codeInput.trim().length < 6}
                className="dojo-btn-primary px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" />
                {addingByCode ? 'Sending...' : 'Add Friend'}
              </button>
            </form>

            {errorMsg && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span className="flex-1">{errorMsg}</span>
                <button
                  type="button"
                  onClick={() => setErrorMsg(null)}
                  className="p-0.5 text-rose-500 hover:text-rose-800 cursor-pointer"
                  aria-label="Dismiss error"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {noticeMsg && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                <span className="flex-1">{noticeMsg}</span>
                <button
                  type="button"
                  onClick={() => setNoticeMsg(null)}
                  className="p-0.5 text-emerald-600 hover:text-emerald-900 cursor-pointer"
                  aria-label="Dismiss notice"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </section>

          {/* 4. Segmented View Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="dojo-segmented flex-wrap">
              {(
                [
                  {
                    id: 'friends' as const,
                    label: 'My Friends',
                    count: acceptedFriends.length,
                    icon: Users,
                  },
                  {
                    id: 'requests' as const,
                    label: 'Requests',
                    count: incomingRequests.length + outgoingRequests.length,
                    highlight: incomingRequests.length > 0,
                    icon: UserCheck,
                  },
                  {
                    id: 'discover' as const,
                    label: 'Find Classmates',
                    count: directory.length,
                    icon: Search,
                  },
                  {
                    id: 'leaderboard' as const,
                    label: 'Leaderboard',
                    count: leaderboardEntries.length,
                    icon: Trophy,
                  },
                ]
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
                    <Icon
                      className={`w-3.5 h-3.5 ${active ? 'theme-accent-text' : 'text-slate-400'}`}
                    />
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        tab.highlight
                          ? 'text-rose-600 font-extrabold'
                          : active
                          ? 'theme-accent-text font-extrabold'
                          : 'text-slate-400 font-semibold'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── TAB 1: MY FRIENDS ── */}
          {activeTab === 'friends' && (
            <section className="space-y-4">
              {acceptedFriends.length === 0 ? (
                <div className="dojo-card p-10 text-center space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-500 mx-auto flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="max-w-md mx-auto space-y-1.5">
                    <h3 className="text-base font-extrabold text-slate-900">
                      No study friends added yet
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Share your Friend Code (<span className="font-mono font-bold">{myFriendCode}</span>)
                      with your IB classmates or browse discoverable scholars taking the same HL/SL
                      subjects.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('discover')}
                      className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                    >
                      <Search className="w-3.5 h-3.5" />
                      Browse IB Classmates
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopyFriendCode()}
                      className="dojo-btn-soft px-4 py-2 text-xs whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy My Friend Code
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {acceptedFriends.map((row) => {
                    const f = row.profile;
                    const friendName = f?.displayName ?? 'IB Classmate';
                    const sharedLabels = f
                      ? getSharedCourseLabels(selectedCourseIds, f.selectedCourseIds)
                      : [];
                    const isCheering = cheerTargetId === row.friendship.id;
                    const isConfirmingUnfriend = confirmUnfriendId === row.friendship.id;
                    const isBusy = busyId === row.friendship.id;

                    return (
                      <article
                        key={row.friendship.id}
                        className="dojo-card p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <ProfileAvatar
                                icon={f?.avatarIcon ?? 'initials'}
                                color={f?.avatarColor ?? 'indigo'}
                                displayName={friendName}
                                shape="circle"
                                size="md"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-extrabold text-slate-900 truncate">
                                  {friendName}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {f
                                    ? `${f.gradeLevel} · ${f.examSession}${
                                        f.scholarTag ? ` · ${f.scholarTag}` : ''
                                      }`
                                    : 'Private profile'}
                                </p>
                              </div>
                            </div>
                            {f && (
                              <span className="text-[11px] font-mono font-bold text-slate-400 shrink-0 tabular-nums">
                                {f.friendCode}
                              </span>
                            )}
                          </div>

                          {f?.studyMotto && (
                            <p className="text-xs text-slate-600 italic">“{f.studyMotto}”</p>
                          )}

                          {/* Clean Metrics Strip (Zero-Pill) */}
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-700 pt-1 border-t border-slate-100 tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                              {(f?.xp ?? 0).toLocaleString()} XP
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Flame className="w-3.5 h-3.5 text-orange-500" />
                              {f?.streakDays ?? 0}d streak
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5 theme-accent-text" />
                              {f?.completedLessonsCount ?? 0} lessons
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5 text-rose-500" />
                              {row.friendship.cheerCount} cheers
                            </span>
                          </div>

                          {sharedLabels.length > 0 && (
                            <p className="text-xs text-slate-600">
                              <span className="font-bold text-slate-800">
                                {sharedLabels.length} shared{' '}
                                {sharedLabels.length === 1 ? 'course' : 'courses'}:
                              </span>{' '}
                              {sharedLabels.slice(0, 3).join(', ')}
                              {sharedLabels.length > 3 ? ` +${sharedLabels.length - 3}` : ''}
                            </p>
                          )}

                          {row.friendship.lastCheerNote && (
                            <div className="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 text-xs text-slate-700">
                              <span className="font-bold text-slate-900">
                                {row.friendship.lastCheerBy === currentUid ? 'You' : friendName}{' '}
                                cheered:
                              </span>{' '}
                              “{row.friendship.lastCheerNote}”
                            </div>
                          )}
                        </div>

                        {/* Inline Study Cheer Composer */}
                        {isCheering ? (
                          <div className="space-y-2.5 pt-3 border-t border-slate-100">
                            <div className="flex flex-wrap gap-1.5">
                              {STUDY_CHEER_PRESETS.slice(0, 3).map((preset) => (
                                <button
                                  key={preset}
                                  type="button"
                                  onClick={() => setCheerNote(preset)}
                                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                                    cheerNote === preset
                                      ? 'theme-accent-soft'
                                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {preset}
                                </button>
                              ))}
                            </div>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={cheerNote}
                                onChange={(e) => setCheerNote(e.target.value.slice(0, 80))}
                                maxLength={80}
                                placeholder="Write a short study cheer..."
                                className="flex-1 min-w-0 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                              />
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleSendCheer(row.friendship.id, friendName)}
                                className="dojo-btn-primary px-3 py-1.5 text-xs whitespace-nowrap"
                              >
                                <Send className="w-3.5 h-3.5" />
                                Send
                              </button>
                              <button
                                type="button"
                                onClick={() => setCheerTargetId(null)}
                                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                                aria-label="Cancel cheer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => {
                                setCheerTargetId(row.friendship.id);
                                setCheerNote(STUDY_CHEER_PRESETS[0]);
                                setConfirmUnfriendId(null);
                              }}
                              className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                            >
                              <Heart className="w-3.5 h-3.5 text-rose-500" />
                              Send Study Cheer
                            </button>

                            {isConfirmingUnfriend ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleRemoveFriendship(
                                      row.friendship.id,
                                      `Removed ${friendName} from your friends.`
                                    )
                                  }
                                  className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer whitespace-nowrap"
                                >
                                  Confirm Remove
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmUnfriendId(null)}
                                  className="px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmUnfriendId(row.friendship.id)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-rose-600 cursor-pointer transition-colors whitespace-nowrap"
                              >
                                <UserMinus className="w-3.5 h-3.5" />
                                Unfriend
                              </button>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ── TAB 2: REQUESTS ── */}
          {activeTab === 'requests' && (
            <section className="space-y-6">
              {/* Incoming */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Incoming Requests ({incomingRequests.length})
                </h3>
                {incomingRequests.length === 0 ? (
                  <div className="dojo-card p-6 text-xs text-slate-500">
                    No incoming friend requests right now.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {incomingRequests.map((row) => {
                      const f = row.profile;
                      const otherName = f?.displayName ?? 'IB Classmate';
                      const shared = f
                        ? getSharedCourseLabels(selectedCourseIds, f.selectedCourseIds)
                        : [];
                      const isBusy = busyId === row.friendship.id;
                      return (
                        <div
                          key={row.friendship.id}
                          className="dojo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ProfileAvatar
                              icon={f?.avatarIcon ?? 'initials'}
                              color={f?.avatarColor ?? 'indigo'}
                              displayName={otherName}
                              shape="circle"
                              size="sm"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-slate-900 truncate">
                                {otherName}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {f
                                  ? `${f.gradeLevel} · ${f.examSession} · ${shared.length} shared courses`
                                  : 'Wants to connect as study friends'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleRespondRequest(row.friendship.id, 'accepted', otherName)
                              }
                              className="dojo-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Accept
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleRespondRequest(row.friendship.id, 'declined', otherName)
                              }
                              className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                            >
                              Decline
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Outgoing */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Sent Requests ({outgoingRequests.length})
                </h3>
                {outgoingRequests.length === 0 ? (
                  <div className="dojo-card p-6 text-xs text-slate-500">
                    No outgoing pending requests.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {outgoingRequests.map((row) => {
                      const f = row.profile;
                      const otherName = f?.displayName ?? 'IB Classmate';
                      const isBusy = busyId === row.friendship.id;
                      return (
                        <div
                          key={row.friendship.id}
                          className="dojo-card p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ProfileAvatar
                              icon={f?.avatarIcon ?? 'initials'}
                              color={f?.avatarColor ?? 'indigo'}
                              displayName={otherName}
                              shape="circle"
                              size="sm"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 truncate">
                                {otherName}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                Waiting for response
                                {f ? ` · ${f.friendCode}` : ''}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void handleRemoveFriendship(
                                row.friendship.id,
                                `Cancelled request to ${otherName}.`
                              )
                            }
                            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                          >
                            Cancel Request
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ── TAB 3: FIND CLASSMATES ── */}
          {activeTab === 'discover' && (
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={discoverQuery}
                    onChange={(e) => setDiscoverQuery(e.target.value)}
                    placeholder="Filter classmates by name, scholar tag, session, or code..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSharedCoursesOnly((prev) => !prev)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    sharedCoursesOnly
                      ? 'theme-accent-soft'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  Shared IB courses only
                </button>
              </div>

              {filteredDirectory.length === 0 ? (
                <div className="dojo-card p-8 text-center space-y-2">
                  <p className="text-sm font-extrabold text-slate-900">
                    No matching classmates found right now
                  </p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    {directory.length === 0
                      ? 'Other IB students will appear here once they sign in with classmate discovery enabled. Share your Friend Code to invite a friend directly!'
                      : 'Try clearing your search filter or turning off "Shared IB courses only".'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredDirectory.map(({ scholar, sharedLabels }) => {
                    const rel = relationshipByUid.get(scholar.uid);
                    const isBusy = busyId === scholar.uid || (rel && busyId === rel.friendship.id);

                    return (
                      <article
                        key={scholar.uid}
                        className="dojo-card p-5 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <ProfileAvatar
                                icon={scholar.avatarIcon}
                                color={scholar.avatarColor}
                                displayName={scholar.displayName}
                                shape="circle"
                                size="md"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-extrabold text-slate-900 truncate">
                                  {scholar.displayName}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {scholar.gradeLevel} · {scholar.examSession}
                                  {scholar.scholarTag ? ` · ${scholar.scholarTag}` : ''}
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-mono font-bold text-slate-400 shrink-0 tabular-nums">
                              {scholar.friendCode}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-600 tabular-nums">
                            <span>{scholar.xp.toLocaleString()} XP</span>
                            <span>·</span>
                            <span>{scholar.streakDays}d streak</span>
                            <span>·</span>
                            <span>
                              {sharedLabels.length > 0
                                ? `${sharedLabels.length} shared ${
                                    sharedLabels.length === 1 ? 'course' : 'courses'
                                  }`
                                : `${scholar.selectedCourseIds.length} IB courses`}
                            </span>
                          </div>

                          {sharedLabels.length > 0 && (
                            <p className="text-xs text-slate-500 truncate">
                              Shared: {sharedLabels.join(', ')}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-end pt-2 border-t border-slate-100">
                          {rel?.friendship.status === 'accepted' ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                              <UserCheck className="w-3.5 h-3.5" />
                              Study Friends
                            </span>
                          ) : rel?.friendship.status === 'pending' &&
                            rel.friendship.requesterUid === currentUid ? (
                            <span className="text-xs font-bold text-slate-500">Request Sent</span>
                          ) : rel?.friendship.status === 'pending' &&
                            rel.friendship.recipientUid === currentUid ? (
                            <button
                              type="button"
                              disabled={Boolean(isBusy)}
                              onClick={() =>
                                void handleRespondRequest(
                                  rel.friendship.id,
                                  'accepted',
                                  scholar.displayName
                                )
                              }
                              className="dojo-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Accept Request
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={Boolean(isBusy)}
                              onClick={() => void handleSendRequestToUid(scholar)}
                              className="dojo-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              Add Friend
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ── TAB 4: LEADERBOARD ── */}
          {activeTab === 'leaderboard' && (
            <section className="dojo-card overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Study Circle Leaderboard
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Friendly motivation across you and your accepted IB study friends.
                  </p>
                </div>

                <div className="dojo-segmented">
                  <button
                    type="button"
                    onClick={() => setLeaderboardSort('xp')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                      leaderboardSort === 'xp'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    By Total XP
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeaderboardSort('streak')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                      leaderboardSort === 'streak'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    By Streak
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {leaderboardEntries.map((entry, idx) => {
                  const rank = idx + 1;
                  return (
                    <div
                      key={entry.uid}
                      className={`px-6 py-3.5 flex items-center justify-between gap-4 ${
                        entry.isMe ? 'bg-slate-50/90' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-7 text-center text-sm font-extrabold tabular-nums shrink-0 ${
                            rank === 1
                              ? 'text-amber-600'
                              : rank === 2
                              ? 'text-slate-600'
                              : rank === 3
                              ? 'text-orange-600'
                              : 'text-slate-400'
                          }`}
                        >
                          #{rank}
                        </span>

                        <ProfileAvatar
                          icon={entry.avatarIcon}
                          color={entry.avatarColor}
                          displayName={entry.displayName}
                          photoUrl={entry.photoUrl}
                          adjustments={entry.isMe ? pfpAdjustments : undefined}
                          shape="circle"
                          size="sm"
                        />

                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-slate-900 truncate">
                            {entry.displayName}
                            {entry.isMe && (
                              <span className="ml-1.5 text-xs font-bold theme-accent-text">
                                (You)
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {entry.gradeLevel} · {entry.examSession} · {entry.completedLessonsCount}{' '}
                            lessons
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0 tabular-nums">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                          <Flame className="w-3.5 h-3.5 text-orange-500" />
                          {entry.streakDays}d
                        </span>
                        <span className="text-sm font-extrabold text-slate-900 min-w-[74px] text-right">
                          {entry.xp.toLocaleString()} XP
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
