import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { CoreGrade } from '../data/core';
import type { CardConfidence } from '../components/FlashcardsAndTerms';
import type { PlannedSubject } from '../components/DiplomaScorePlanner';
import {
  sanitizeGamificationState,
  type GamificationState,
} from './gamification';
import {
  sanitizeCustomization,
  type UserCustomization,
} from './customization';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Startup Firestore connectivity check (per Firebase integration guidelines)
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type GradeLevel = 'DP1 (Year 1)' | 'DP2 (Year 2)' | 'Pre-IB / MYP 5';
export type ExamSession = 'May 2026' | 'Nov 2026' | 'May 2027' | 'Nov 2027' | 'May 2028';

export const GRADE_LEVEL_OPTIONS: GradeLevel[] = [
  'DP1 (Year 1)',
  'DP2 (Year 2)',
  'Pre-IB / MYP 5',
];

export const EXAM_SESSION_OPTIONS: ExamSession[] = [
  'May 2026',
  'Nov 2026',
  'May 2027',
  'Nov 2027',
  'May 2028',
];

export interface StudentProfile {
  uid: string;
  displayName: string;
  email: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  targetScore: number;
  selectedCourseIds: string[];
  hlCourseIds: string[];
  onboardingComplete: boolean;
  customization?: UserCustomization;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StudyProgressPayload {
  completedLessons: Record<string, boolean>;
  eeMilestones: Record<string, boolean>;
  casOutcomes: Record<string, boolean>;
  cardConfidence: Record<string, CardConfidence>;
  quizAnswers: Record<string, number>;
  plannedSubjects: PlannedSubject[];
  tokGrade: CoreGrade;
  eeGrade: CoreGrade;
  casComplete: boolean;
  gamification?: GamificationState;
}

export interface CustomStudyFlashcard {
  id: string;
  term: string;
  category: string;
  definition: string;
  tip: string;
}

export interface CustomStudyQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CustomStudyFillBlank {
  id: string;
  sentenceWithBlank: string;
  answer: string;
  hint: string;
}

export interface CustomStudyTrueFalse {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface CustomStudySet {
  id: string;
  title: string;
  subject: string;
  sourceLabel: string;
  summaryPoints: string[];
  flashcards: CustomStudyFlashcard[];
  quizQuestions: CustomStudyQuizQuestion[];
  fillBlanks: CustomStudyFillBlank[];
  trueFalseItems: CustomStudyTrueFalse[];
  createdAtIso: string;
}

// Validation synchronicity helpers matching firebase-blueprint.json & firestore.rules verbatim
const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const VALID_CORE_GRADES: CoreGrade[] = ['A', 'B', 'C', 'D', 'E'];

function sanitizeDisplayName(name: string): string {
  const cleaned = name.trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : 'IBDP Scholar';
}

function sanitizeTargetScore(score: number): number {
  const rounded = Math.round(Number.isFinite(score) ? score : 38);
  return Math.max(24, Math.min(45, rounded));
}

function sanitizeCourseIds(ids: string[], maxLen: number): string[] {
  const deduped = Array.from(
    new Set(
      ids
        .map((id) => id.trim().slice(0, 24))
        .filter((id) => id.length >= 1 && VALID_ID_REGEX.test(id))
    )
  );
  return deduped.slice(0, maxLen);
}

function sanitizeBoolMap(
  record: Record<string, boolean>,
  maxEntries: number
): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  const entries = Object.entries(record).slice(0, maxEntries);
  for (const [k, v] of entries) {
    if (k && typeof v === 'boolean') {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeProgressForFirestore(progress: StudyProgressPayload): StudyProgressPayload {
  const cardConfidence: Record<string, CardConfidence> = {};
  for (const [k, v] of Object.entries(progress.cardConfidence).slice(0, 100)) {
    if (v === 'again' || v === 'good' || v === 'mastered') {
      cardConfidence[k] = v;
    }
  }

  const quizAnswers: Record<string, number> = {};
  for (const [k, v] of Object.entries(progress.quizAnswers).slice(0, 100)) {
    if (typeof v === 'number' && Number.isInteger(v)) {
      quizAnswers[k] = v;
    }
  }

  const tokGrade = VALID_CORE_GRADES.includes(progress.tokGrade) ? progress.tokGrade : 'B';
  const eeGrade = VALID_CORE_GRADES.includes(progress.eeGrade) ? progress.eeGrade : 'A';

  return {
    completedLessons: sanitizeBoolMap(progress.completedLessons, 1000),
    eeMilestones: sanitizeBoolMap(progress.eeMilestones, 20),
    casOutcomes: sanitizeBoolMap(progress.casOutcomes, 20),
    cardConfidence,
    quizAnswers,
    plannedSubjects: progress.plannedSubjects.slice(0, 6),
    tokGrade,
    eeGrade,
    casComplete: Boolean(progress.casComplete),
    gamification: sanitizeGamificationState(progress.gamification),
  };
}

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const trimmedEmail = email.trim();
  const trimmedName = sanitizeDisplayName(name);
  const credential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
  await updateProfile(credential.user, { displayName: trimmedName });
  try {
    await sendEmailVerification(credential.user);
  } catch (err) {
    console.error('Could not send initial verification email:', err);
  }
  return credential.user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function refreshVerifiedUser(user: User): Promise<boolean> {
  await user.reload();
  await user.getIdToken(true);
  return Boolean(auth.currentUser?.emailVerified);
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function fetchStudentWorkspace(uid: string): Promise<{
  profile: StudentProfile | null;
  progress: StudyProgressPayload | null;
}> {
  const profilePath = `users/${uid}`;
  let profile: StudentProfile | null = null;

  try {
    const profileSnap = await getDoc(doc(db, 'users', uid));
    if (profileSnap.exists()) {
      profile = profileSnap.data() as StudentProfile;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, profilePath);
  }

  if (!profile) {
    return { profile: null, progress: null };
  }

  const progressPath = `users/${uid}/progress/study`;
  let progress: StudyProgressPayload | null = null;
  try {
    const progressSnap = await getDoc(doc(db, 'users', uid, 'progress', 'study'));
    if (progressSnap.exists()) {
      const data = progressSnap.data();
      progress = {
        completedLessons: (data.completedLessons as Record<string, boolean>) ?? {},
        eeMilestones: (data.eeMilestones as Record<string, boolean>) ?? {},
        casOutcomes: (data.casOutcomes as Record<string, boolean>) ?? {},
        cardConfidence: (data.cardConfidence as Record<string, CardConfidence>) ?? {},
        quizAnswers: (data.quizAnswers as Record<string, number>) ?? {},
        plannedSubjects: Array.isArray(data.plannedSubjects)
          ? (data.plannedSubjects as PlannedSubject[])
          : [],
        tokGrade: (data.tokGrade as CoreGrade) ?? 'B',
        eeGrade: (data.eeGrade as CoreGrade) ?? 'A',
        casComplete: Boolean(data.casComplete),
        gamification: sanitizeGamificationState(data.gamification),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, progressPath);
  }

  return { profile, progress };
}

export async function saveOnboardingWorkspace(
  user: User,
  profileInput: {
    displayName: string;
    gradeLevel: GradeLevel;
    examSession: ExamSession;
    targetScore: number;
    selectedCourseIds: string[];
    hlCourseIds: string[];
    customization?: UserCustomization;
  },
  initialProgress: StudyProgressPayload,
  profileAlreadyExists: boolean
): Promise<StudentProfile> {
  const uid = user.uid;
  const email = (user.email ?? 'student@example.com').trim().slice(0, 160);
  const selectedCourseIds = sanitizeCourseIds(profileInput.selectedCourseIds, 11);
  const safeSelected = selectedCourseIds.length > 0 ? selectedCourseIds : ['chemistry'];
  const hlCourseIds = sanitizeCourseIds(
    profileInput.hlCourseIds.filter((id) => safeSelected.includes(id)),
    11
  );
  const safeCustomization = profileInput.customization
    ? sanitizeCustomization(profileInput.customization)
    : undefined;

  const sanitizedProfile: StudentProfile = {
    uid,
    displayName: sanitizeDisplayName(profileInput.displayName),
    email,
    gradeLevel: GRADE_LEVEL_OPTIONS.includes(profileInput.gradeLevel)
      ? profileInput.gradeLevel
      : 'DP1 (Year 1)',
    examSession: EXAM_SESSION_OPTIONS.includes(profileInput.examSession)
      ? profileInput.examSession
      : 'May 2027',
    targetScore: sanitizeTargetScore(profileInput.targetScore),
    selectedCourseIds: safeSelected,
    hlCourseIds,
    onboardingComplete: true,
    ...(safeCustomization ? { customization: safeCustomization } : {}),
  };

  const sanitizedProgress = sanitizeProgressForFirestore(initialProgress);
  const profileRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', 'study');

  if (profileAlreadyExists) {
    try {
      await updateDoc(profileRef, {
        displayName: sanitizedProfile.displayName,
        gradeLevel: sanitizedProfile.gradeLevel,
        examSession: sanitizedProfile.examSession,
        targetScore: sanitizedProfile.targetScore,
        selectedCourseIds: sanitizedProfile.selectedCourseIds,
        hlCourseIds: sanitizedProfile.hlCourseIds,
        onboardingComplete: true,
        ...(safeCustomization ? { customization: safeCustomization } : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
    }

    try {
      await updateDoc(progressRef, {
        ...sanitizedProgress,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/progress/study`);
    }

    return sanitizedProfile;
  }

  // Atomic batch write for new student account creation (satisfies existsAfter Master Gate)
  try {
    const batch = writeBatch(db);
    batch.set(profileRef, {
      ...sanitizedProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(progressRef, {
      uid,
      ...sanitizedProgress,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
  }

  return sanitizedProfile;
}

export async function saveUserCustomizationToFirestore(
  uid: string,
  customization: UserCustomization
): Promise<void> {
  const safeCustomization = sanitizeCustomization(customization);
  try {
    await updateDoc(doc(db, 'users', uid), {
      customization: safeCustomization,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function saveStudyProgressToFirestore(
  uid: string,
  progress: StudyProgressPayload
): Promise<void> {
  const progressPath = `users/${uid}/progress/study`;
  const sanitized = sanitizeProgressForFirestore(progress);
  try {
    await updateDoc(doc(db, 'users', uid, 'progress', 'study'), {
      ...sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, progressPath);
  }
}

function sanitizeCustomStudySetForFirestore(uid: string, set: CustomStudySet) {
  return {
    uid,
    title: set.title.trim().slice(0, 80) || 'Custom Study Pack',
    subject: set.subject.trim().slice(0, 50) || 'Custom Study',
    sourceLabel: set.sourceLabel.trim().slice(0, 80) || 'Uploaded Notes',
    summaryPoints: set.summaryPoints.slice(0, 10).map((p) => String(p).slice(0, 260)),
    flashcards: set.flashcards.slice(0, 20).map((fc, idx) => ({
      id: String(fc.id || `fc-${idx + 1}`).slice(0, 32),
      term: String(fc.term || '').slice(0, 90),
      category: String(fc.category || 'Definition').slice(0, 30),
      definition: String(fc.definition || '').slice(0, 420),
      tip: String(fc.tip || '').slice(0, 220),
    })),
    quizQuestions: set.quizQuestions.slice(0, 12).map((q, idx) => ({
      id: String(q.id || `q-${idx + 1}`).slice(0, 32),
      question: String(q.question || '').slice(0, 280),
      options: (Array.isArray(q.options) ? q.options : []).slice(0, 4).map((o) => String(o).slice(0, 180)),
      correctIndex: Number.isInteger(q.correctIndex) ? Math.max(0, Math.min(3, q.correctIndex)) : 0,
      explanation: String(q.explanation || '').slice(0, 360),
    })),
    fillBlanks: set.fillBlanks.slice(0, 12).map((fb, idx) => ({
      id: String(fb.id || `fb-${idx + 1}`).slice(0, 32),
      sentenceWithBlank: String(fb.sentenceWithBlank || '').slice(0, 280),
      answer: String(fb.answer || '').slice(0, 70),
      hint: String(fb.hint || '').slice(0, 180),
    })),
    trueFalseItems: set.trueFalseItems.slice(0, 12).map((tf, idx) => ({
      id: String(tf.id || `tf-${idx + 1}`).slice(0, 32),
      statement: String(tf.statement || '').slice(0, 280),
      isTrue: Boolean(tf.isTrue),
      explanation: String(tf.explanation || '').slice(0, 320),
    })),
    createdAtIso: (set.createdAtIso || new Date().toISOString()).slice(0, 40),
  };
}

export async function fetchCustomStudySets(uid: string): Promise<CustomStudySet[]> {
  const path = `users/${uid}/customSets`;
  try {
    const q = query(
      collection(db, 'users', uid, 'customSets'),
      where('uid', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    const results: CustomStudySet[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: typeof data.title === 'string' ? data.title : 'Custom Study Pack',
        subject: typeof data.subject === 'string' ? data.subject : 'Custom Study',
        sourceLabel: typeof data.sourceLabel === 'string' ? data.sourceLabel : 'Uploaded Notes',
        summaryPoints: Array.isArray(data.summaryPoints) ? (data.summaryPoints as string[]) : [],
        flashcards: Array.isArray(data.flashcards)
          ? (data.flashcards as CustomStudyFlashcard[])
          : [],
        quizQuestions: Array.isArray(data.quizQuestions)
          ? (data.quizQuestions as CustomStudyQuizQuestion[])
          : [],
        fillBlanks: Array.isArray(data.fillBlanks)
          ? (data.fillBlanks as CustomStudyFillBlank[])
          : [],
        trueFalseItems: Array.isArray(data.trueFalseItems)
          ? (data.trueFalseItems as CustomStudyTrueFalse[])
          : [],
        createdAtIso:
          typeof data.createdAtIso === 'string' ? data.createdAtIso : new Date().toISOString(),
      };
    });
    return results.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCustomStudySetToFirestore(
  uid: string,
  set: CustomStudySet
): Promise<void> {
  const safeSetId = VALID_ID_REGEX.test(set.id)
    ? set.id.slice(0, 128)
    : `set_${Date.now()}`;
  const setPath = `users/${uid}/customSets/${safeSetId}`;
  const payload = sanitizeCustomStudySetForFirestore(uid, set);
  try {
    await setDoc(doc(db, 'users', uid, 'customSets', safeSetId), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, setPath);
  }
}

export async function deleteCustomStudySetFromFirestore(
  uid: string,
  setId: string
): Promise<void> {
  const setPath = `users/${uid}/customSets/${setId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'customSets', setId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, setPath);
  }
}
