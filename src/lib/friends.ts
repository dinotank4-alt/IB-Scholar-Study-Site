import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  EXAM_SESSION_OPTIONS,
  GRADE_LEVEL_OPTIONS,
  OperationType,
  db,
  handleFirestoreError,
  type ExamSession,
  type GradeLevel,
} from './firebase';
import {
  DEFAULT_CUSTOMIZATION,
  sanitizeCustomization,
  type AvatarColorId,
  type AvatarIconId,
  type BannerThemeId,
  type UserCustomization,
} from './customization';

export type FriendshipStatus = 'pending' | 'accepted' | 'declined';

export interface PublicScholarProfile {
  uid: string;
  friendCode: string;
  displayName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  scholarTag: string;
  studyMotto: string;
  avatarIcon: AvatarIconId;
  avatarColor: AvatarColorId;
  bannerTheme: BannerThemeId;
  selectedCourseIds: string[];
  xp: number;
  streakDays: number;
  completedLessonsCount: number;
  discoverable: boolean;
}

export interface FriendshipRecord {
  id: string;
  participants: [string, string];
  requesterUid: string;
  recipientUid: string;
  status: FriendshipStatus;
  cheerCount: number;
  lastCheerBy: string;
  lastCheerNote: string;
  updatedAtMs: number;
}

export interface FriendWithProfile {
  friendship: FriendshipRecord;
  otherUid: string;
  profile: PublicScholarProfile | null;
}

export interface SyncPublicProfileInput {
  displayName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  customization: UserCustomization;
  selectedCourseIds: string[];
  xp: number;
  streakDays: number;
  completedLessonsCount: number;
  discoverable: boolean;
}

export const STUDY_CHEER_PRESETS: string[] = [
  'Keep that IB streak alive!',
  'You got this Paper 1 & 2!',
  'Proud of your study focus today!',
  'Level 7 energy right here!',
  'Take a quick water break & crush the next unit!',
];

const FRIEND_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const LOCAL_DISCOVERABLE_KEY = 'ib_scholar_friends_discoverable_v1';

export function loadLocalFriendsDiscoverable(): boolean {
  try {
    const raw = window.localStorage.getItem(LOCAL_DISCOVERABLE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveLocalFriendsDiscoverable(discoverable: boolean): void {
  try {
    window.localStorage.setItem(LOCAL_DISCOVERABLE_KEY, discoverable ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

/**
 * Generates a deterministic, rules-compliant friend code matching ^IB-[A-Z0-9]{6}$
 * from a Firebase user UID (or guest identifier for preview display).
 */
export function generateFriendCodeForUid(uid: string): string {
  let h1 = 2166136261;
  let h2 = 16777619;
  const seed = uid || 'ib-scholar-guest';
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 16777619);
    h2 ^= ch + i * 31;
    h2 = Math.imul(h2, 2246822519);
  }
  const chars: string[] = [];
  let state = (h1 >>> 0) ^ ((h2 >>> 0) << 1);
  for (let i = 0; i < 6; i++) {
    state = Math.imul(state ^ (state >>> 15), 2246822507) >>> 0;
    const idx = (state + i * 7 + (h2 >>> (i * 4))) % FRIEND_CODE_ALPHABET.length;
    chars.push(FRIEND_CODE_ALPHABET[Math.abs(idx) % FRIEND_CODE_ALPHABET.length]);
  }
  return `IB-${chars.join('')}`;
}

export function normalizeFriendCodeInput(input: string): string {
  const compact = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (compact.startsWith('IB') && compact.length === 8) {
    return `IB-${compact.slice(2)}`;
  }
  if (compact.length === 6) {
    return `IB-${compact}`;
  }
  const trimmed = input.trim().toUpperCase();
  return trimmed;
}

export function buildCanonicalFriendshipId(uid1: string, uid2: string): {
  friendshipId: string;
  participants: [string, string];
} {
  const sorted = [uid1, uid2].sort() as [string, string];
  return {
    friendshipId: `${sorted[0]}_${sorted[1]}`,
    participants: sorted,
  };
}

function sanitizePublicProfilePayload(uid: string, input: SyncPublicProfileInput) {
  const safeCustom = sanitizeCustomization(input.customization);
  const cleanName = input.displayName.trim().slice(0, 80) || 'IB Scholar';
  const safeCourses = Array.from(
    new Set(
      input.selectedCourseIds
        .map((id) => id.trim().slice(0, 24))
        .filter((id) => id.length >= 1 && VALID_ID_REGEX.test(id))
    )
  ).slice(0, 11);

  return {
    uid,
    friendCode: generateFriendCodeForUid(uid),
    displayName: cleanName,
    gradeLevel: GRADE_LEVEL_OPTIONS.includes(input.gradeLevel)
      ? input.gradeLevel
      : ('DP1 (Year 1)' as GradeLevel),
    examSession: EXAM_SESSION_OPTIONS.includes(input.examSession)
      ? input.examSession
      : ('May 2027' as ExamSession),
    scholarTag: safeCustom.scholarTag.slice(0, 40),
    studyMotto: safeCustom.studyMotto.slice(0, 120),
    avatarIcon: safeCustom.avatarIcon,
    avatarColor: safeCustom.avatarColor,
    bannerTheme: safeCustom.bannerTheme,
    selectedCourseIds: safeCourses.length > 0 ? safeCourses : ['chemistry'],
    xp: Math.max(0, Math.min(1000000, Math.round(Number.isFinite(input.xp) ? input.xp : 0))),
    streakDays: Math.max(
      0,
      Math.min(3650, Math.round(Number.isFinite(input.streakDays) ? input.streakDays : 0))
    ),
    completedLessonsCount: Math.max(
      0,
      Math.min(
        1000,
        Math.round(Number.isFinite(input.completedLessonsCount) ? input.completedLessonsCount : 0)
      )
    ),
    discoverable: Boolean(input.discoverable),
  };
}

function parsePublicProfileDoc(id: string, data: Record<string, unknown>): PublicScholarProfile {
  const safeCustom = sanitizeCustomization({
    avatarIcon: data.avatarIcon as AvatarIconId,
    avatarColor: data.avatarColor as AvatarColorId,
    bannerTheme: data.bannerTheme as BannerThemeId,
    scholarTag: typeof data.scholarTag === 'string' ? data.scholarTag : '',
    studyMotto: typeof data.studyMotto === 'string' ? data.studyMotto : '',
  });

  return {
    uid: typeof data.uid === 'string' ? data.uid : id,
    friendCode:
      typeof data.friendCode === 'string' ? data.friendCode : generateFriendCodeForUid(id),
    displayName:
      typeof data.displayName === 'string' && data.displayName.trim()
        ? data.displayName
        : 'IB Scholar',
    gradeLevel: GRADE_LEVEL_OPTIONS.includes(data.gradeLevel as GradeLevel)
      ? (data.gradeLevel as GradeLevel)
      : 'DP1 (Year 1)',
    examSession: EXAM_SESSION_OPTIONS.includes(data.examSession as ExamSession)
      ? (data.examSession as ExamSession)
      : 'May 2027',
    scholarTag: safeCustom.scholarTag,
    studyMotto: safeCustom.studyMotto,
    avatarIcon: safeCustom.avatarIcon ?? DEFAULT_CUSTOMIZATION.avatarIcon,
    avatarColor: safeCustom.avatarColor ?? DEFAULT_CUSTOMIZATION.avatarColor,
    bannerTheme: safeCustom.bannerTheme ?? DEFAULT_CUSTOMIZATION.bannerTheme,
    selectedCourseIds: Array.isArray(data.selectedCourseIds)
      ? (data.selectedCourseIds as string[])
      : [],
    xp: typeof data.xp === 'number' ? Math.max(0, Math.round(data.xp)) : 0,
    streakDays: typeof data.streakDays === 'number' ? Math.max(0, Math.round(data.streakDays)) : 0,
    completedLessonsCount:
      typeof data.completedLessonsCount === 'number'
        ? Math.max(0, Math.round(data.completedLessonsCount))
        : 0,
    discoverable: typeof data.discoverable === 'boolean' ? data.discoverable : true,
  };
}

function parseFriendshipDoc(id: string, data: Record<string, unknown>): FriendshipRecord | null {
  const participants = Array.isArray(data.participants) ? data.participants : [];
  if (participants.length !== 2) return null;
  const status = data.status;
  if (status !== 'pending' && status !== 'accepted' && status !== 'declined') return null;

  const updatedAtObj = data.updatedAt as { toMillis?: () => number } | undefined;
  const updatedAtMs =
    updatedAtObj && typeof updatedAtObj.toMillis === 'function' ? updatedAtObj.toMillis() : 0;

  return {
    id,
    participants: [String(participants[0]), String(participants[1])],
    requesterUid: String(data.requesterUid ?? ''),
    recipientUid: String(data.recipientUid ?? ''),
    status,
    cheerCount: typeof data.cheerCount === 'number' ? Math.max(0, Math.round(data.cheerCount)) : 0,
    lastCheerBy: typeof data.lastCheerBy === 'string' ? data.lastCheerBy : '',
    lastCheerNote: typeof data.lastCheerNote === 'string' ? data.lastCheerNote : '',
    updatedAtMs,
  };
}

/**
 * Creates or updates the signed-in user's PII-free public scholar card in /publicProfiles/{uid}.
 */
export async function syncMyPublicProfile(
  uid: string,
  input: SyncPublicProfileInput
): Promise<PublicScholarProfile> {
  const path = `publicProfiles/${uid}`;
  const ref = doc(db, 'publicProfiles', uid);
  const payload = sanitizePublicProfilePayload(uid, input);

  let existingSnap;
  try {
    existingSnap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!existingSnap.exists()) {
    try {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return payload;
  }

  // Update ONLY the mutable fields allowed by firestore.rules (keep uid, friendCode, createdAt immutable)
  const existingData = existingSnap.data() as Record<string, unknown>;
  const keptFriendCode =
    typeof existingData.friendCode === 'string' ? existingData.friendCode : payload.friendCode;

  try {
    await updateDoc(ref, {
      displayName: payload.displayName,
      gradeLevel: payload.gradeLevel,
      examSession: payload.examSession,
      scholarTag: payload.scholarTag,
      studyMotto: payload.studyMotto,
      avatarIcon: payload.avatarIcon,
      avatarColor: payload.avatarColor,
      bannerTheme: payload.bannerTheme,
      selectedCourseIds: payload.selectedCourseIds,
      xp: payload.xp,
      streakDays: payload.streakDays,
      completedLessonsCount: payload.completedLessonsCount,
      discoverable: payload.discoverable,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }

  return {
    ...payload,
    friendCode: keptFriendCode,
  };
}

export async function fetchMyPublicProfile(uid: string): Promise<PublicScholarProfile | null> {
  const path = `publicProfiles/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'publicProfiles', uid));
    if (!snap.exists()) return null;
    return parsePublicProfileDoc(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchDiscoverableScholars(
  currentUid: string
): Promise<PublicScholarProfile[]> {
  const path = 'publicProfiles';
  try {
    const q = query(
      collection(db, 'publicProfiles'),
      where('discoverable', '==', true),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => parsePublicProfileDoc(d.id, d.data() as Record<string, unknown>))
      .filter((p) => p.uid !== currentUid)
      .sort((a, b) => b.xp - a.xp);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function findScholarByFriendCode(
  rawCode: string
): Promise<PublicScholarProfile | null> {
  const normalized = normalizeFriendCodeInput(rawCode);
  if (!/^IB-[A-Z0-9]{6}$/.test(normalized)) {
    return null;
  }
  const path = 'publicProfiles';
  try {
    const q = query(
      collection(db, 'publicProfiles'),
      where('discoverable', '==', true),
      where('friendCode', '==', normalized),
      limit(1)
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return parsePublicProfileDoc(d.id, d.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchMyFriendshipsWithProfiles(
  myUid: string
): Promise<FriendWithProfile[]> {
  const path = 'friendships';
  let records: FriendshipRecord[] = [];

  try {
    const q = query(
      collection(db, 'friendships'),
      where('participants', 'array-contains', myUid),
      limit(50)
    );
    const snap = await getDocs(q);
    records = snap.docs
      .map((d) => parseFriendshipDoc(d.id, d.data() as Record<string, unknown>))
      .filter((r): r is FriendshipRecord => r !== null && r.status !== 'declined');
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }

  const otherUids = Array.from(
    new Set(
      records.map((r) => (r.participants[0] === myUid ? r.participants[1] : r.participants[0]))
    )
  );

  const profileMap = new Map<string, PublicScholarProfile | null>();
  await Promise.all(
    otherUids.map(async (uid) => {
      try {
        const snap = await getDoc(doc(db, 'publicProfiles', uid));
        if (snap.exists()) {
          profileMap.set(uid, parsePublicProfileDoc(snap.id, snap.data() as Record<string, unknown>));
        } else {
          profileMap.set(uid, null);
        }
      } catch {
        // Gracefully handle classmates who set discoverable=false
        profileMap.set(uid, null);
      }
    })
  );

  return records
    .map((friendship) => {
      const otherUid =
        friendship.participants[0] === myUid
          ? friendship.participants[1]
          : friendship.participants[0];
      return {
        friendship,
        otherUid,
        profile: profileMap.get(otherUid) ?? null,
      };
    })
    .sort((a, b) => b.friendship.updatedAtMs - a.friendship.updatedAtMs);
}

export async function sendFriendRequest(
  myUid: string,
  targetUid: string
): Promise<'sent' | 'already-friends' | 'already-pending' | 'accepted-incoming'> {
  if (!myUid || !targetUid || myUid === targetUid) {
    throw new Error('You cannot send a friend request to yourself.');
  }

  const { friendshipId, participants } = buildCanonicalFriendshipId(myUid, targetUid);
  const path = `friendships/${friendshipId}`;
  const ref = doc(db, 'friendships', friendshipId);

  let existingSnap;
  try {
    existingSnap = await getDoc(ref);
  } catch {
    existingSnap = null;
  }

  if (existingSnap && existingSnap.exists()) {
    const existing = parseFriendshipDoc(existingSnap.id, existingSnap.data() as Record<string, unknown>);
    if (existing) {
      if (existing.status === 'accepted') return 'already-friends';
      if (existing.status === 'pending') {
        if (existing.recipientUid === myUid) {
          // They already requested us — accept right away!
          await respondToFriendRequest(friendshipId, 'accepted');
          return 'accepted-incoming';
        }
        return 'already-pending';
      }
      if (existing.status === 'declined') {
        // Declined is terminal on update; remove old record before creating a fresh request
        try {
          await deleteDoc(ref);
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      }
    }
  }

  try {
    await setDoc(ref, {
      participants,
      requesterUid: myUid,
      recipientUid: targetUid,
      status: 'pending',
      cheerCount: 0,
      lastCheerBy: '',
      lastCheerNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return 'sent';
}

export async function respondToFriendRequest(
  friendshipId: string,
  status: 'accepted' | 'declined'
): Promise<void> {
  const path = `friendships/${friendshipId}`;
  try {
    await updateDoc(doc(db, 'friendships', friendshipId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function sendStudyCheer(
  friendshipId: string,
  myUid: string,
  note: string
): Promise<void> {
  const path = `friendships/${friendshipId}`;
  const cleanNote = note.trim().slice(0, 80) || STUDY_CHEER_PRESETS[0];
  try {
    await updateDoc(doc(db, 'friendships', friendshipId), {
      cheerCount: increment(1),
      lastCheerBy: myUid,
      lastCheerNote: cleanNote,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeFriendship(friendshipId: string): Promise<void> {
  const path = `friendships/${friendshipId}`;
  try {
    await deleteDoc(doc(db, 'friendships', friendshipId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
