import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Layers,
  Lock,
  LogIn,
  Mail,
  RefreshCw,
  UserPlus,
} from 'lucide-react';
import { IB_SUBJECTS, SUBJECT_GROUPS } from '../data/subjects';
import { TOTAL_LESSONS_COUNT } from '../data/lessons';
import {
  EXAM_SESSION_OPTIONS,
  GRADE_LEVEL_OPTIONS,
  type ExamSession,
  type GradeLevel,
} from '../lib/firebase';

export interface OnboardingDraft {
  displayName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  targetScore: number;
  selectedCourseIds: string[];
  hlCourseIds: string[];
}

interface WelcomeOnboardingProps {
  mode: 'auth' | 'verify-email' | 'onboarding';
  isEditingExisting?: boolean;
  isSignedIn: boolean;
  userEmail?: string | null;
  initialDraft: OnboardingDraft;
  authLoading: boolean;
  authError: string | null;
  authNotice: string | null;
  saving: boolean;
  onGoogleAuth: () => void;
  onEmailSignUp: (name: string, email: string, password: string) => void;
  onEmailSignIn: (email: string, password: string) => void;
  onResetPassword: (email: string) => void;
  onCheckEmailVerified: () => void;
  onResendVerification: () => void;
  onSignOut: () => void;
  onContinueAsGuest: () => void;
  onCompleteOnboarding: (draft: OnboardingDraft) => void;
  onCancelEdit?: () => void;
}

const DEFAULT_RECOMMENDED_COURSES = [
  'eng-a-langlit',
  'spanish-b',
  'economics',
  'business-management',
  'chemistry',
  'math-aa',
];
const DEFAULT_RECOMMENDED_HL = ['business-management', 'chemistry', 'math-aa'];

function getScoreTierDescription(score: number): string {
  if (score >= 42) return 'Top global percentile · Oxbridge, Ivy & ETH competitive range';
  if (score >= 38) return 'Strong honours benchmark · Selective international universities';
  if (score >= 33) return 'Solid above-average Diploma trajectory';
  return 'Focused on clearing the 24-point Diploma award threshold safely';
}

export function WelcomeOnboarding({
  mode,
  isEditingExisting = false,
  isSignedIn,
  userEmail,
  initialDraft,
  authLoading,
  authError,
  authNotice,
  saving,
  onGoogleAuth,
  onEmailSignUp,
  onEmailSignIn,
  onResetPassword,
  onCheckEmailVerified,
  onResendVerification,
  onSignOut,
  onContinueAsGuest,
  onCompleteOnboarding,
  onCancelEdit,
}: WelcomeOnboardingProps) {
  const [authTab, setAuthTab] = useState<'signup' | 'signin'>('signup');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (authTab === 'signup') {
      onEmailSignUp(authName, authEmail, authPassword);
    } else {
      onEmailSignIn(authEmail, authPassword);
    }
  };

  const [displayName, setDisplayName] = useState(initialDraft.displayName);
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(initialDraft.gradeLevel);
  const [examSession, setExamSession] = useState<ExamSession>(initialDraft.examSession);
  const [targetScore, setTargetScore] = useState<number>(initialDraft.targetScore);
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>(
    initialDraft.selectedCourseIds.length > 0
      ? initialDraft.selectedCourseIds
      : DEFAULT_RECOMMENDED_COURSES
  );
  const [hlCourseIds, setHlCourseIds] = useState<string[]>(
    initialDraft.hlCourseIds.length > 0 ? initialDraft.hlCourseIds : DEFAULT_RECOMMENDED_HL
  );

  const toggleCourse = (courseId: string) => {
    setSelectedCourseIds((prev) => {
      if (prev.includes(courseId)) {
        if (prev.length === 1) return prev;
        setHlCourseIds((hlPrev) => hlPrev.filter((id) => id !== courseId));
        return prev.filter((id) => id !== courseId);
      }
      return [...prev, courseId];
    });
  };

  const setCourseLevel = (courseId: string, level: 'HL' | 'SL') => {
    setHlCourseIds((prev) => {
      if (level === 'HL') {
        if (prev.includes(courseId)) return prev;
        return [...prev, courseId];
      }
      return prev.filter((id) => id !== courseId);
    });
  };

  const applyClassicSixPreset = () => {
    setSelectedCourseIds(DEFAULT_RECOMMENDED_COURSES);
    setHlCourseIds(DEFAULT_RECOMMENDED_HL);
  };

  const selectAllCourses = () => {
    setSelectedCourseIds(IB_SUBJECTS.map((s) => s.id));
  };

  const selectedSubjects = IB_SUBJECTS.filter((s) => selectedCourseIds.includes(s.id));
  const hlCount = hlCourseIds.filter((id) => selectedCourseIds.includes(id)).length;
  const slCount = selectedCourseIds.length - hlCount;

  // ── Mode 1: Starting Page (Create Account or Sign In) ──
  if (mode === 'auth') {
    return (
      <div className="min-h-screen bg-[#F6F8FC] text-slate-900 flex flex-col">
        {/* Clean Minimal Masthead */}
        <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
          <div className="max-w-6xl w-full mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white inline-flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                IB Scholar
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 hidden sm:block">
              IB Diploma Programme Study Guide
            </p>
          </div>
        </header>

        {/* Main 2-Column Welcome Split */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-6 lg:px-8 py-8 lg:py-12 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch w-full">
            {/* Left Clean Showcase */}
            <div className="lg:col-span-7 bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/70 border-2 border-indigo-100 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-xs font-bold text-indigo-600">
                  Interactive IBDP Study Guide
                </p>
                <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
                  Learn every IB subject step by step, built around your courses.
                </h1>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Pick your exact HL and SL subjects in under a minute and study{' '}
                  {TOTAL_LESSONS_COUNT} beginner-friendly lessons with visual diagrams, flashcards,
                  practice quizzes, and a 45-point Diploma planner.
                </p>

                <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-indigo-100">
                  <div>
                    <p className="text-2xl font-extrabold text-indigo-600 tabular-nums">
                      {TOTAL_LESSONS_COUNT}
                    </p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">Guided lessons</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-emerald-600 tabular-nums">
                      {IB_SUBJECTS.length} Courses
                    </p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">Full HL &amp; SL syllabuses</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-amber-600 tabular-nums">45 pts</p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">Diploma score planner</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-indigo-100">
                <p className="text-sm font-extrabold text-slate-900">Built for clear, first-principles IB mastery</p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Every topic starts from zero with visual diagrams, study notes, flashcards, and
                  quizzes — covering Biology (238 HL), Chemistry (110 HL), Business Management (56
                  SL), Physics, Math AA, Economics, History, Psychology, English A, French B,
                  Mandarin B, Spanish B, and Visual Arts.
                </p>
              </div>
            </div>

            {/* Right Account Creation & Sign-In Card */}
            <div className="lg:col-span-5 bg-white border-2 border-slate-200 rounded-3xl flex flex-col justify-between shadow-sm">
              <div className="p-7 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Segmented Auth Mode Switch */}
                  <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setAuthTab('signup')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                        authTab === 'signup'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Create Account
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthTab('signin')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                        authTab === 'signin'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      Sign In
                    </button>
                  </div>

                  <div className="mt-6">
                    <h2 className="text-2xl font-bold text-black leading-tight">
                      {authTab === 'signup'
                        ? 'Create your student account'
                        : 'Welcome back to IB Scholar'}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                      {authTab === 'signup'
                        ? 'Use your email or Google account to pick your IBDP courses, grade level, and save progress.'
                        : 'Sign in with email or Google to return to your saved IB courses and study progress.'}
                    </p>
                  </div>

                  {authError && (
                    <div className="mt-4 p-3.5 rounded-lg bg-[#FDF2F2] border border-[#7F1D1D]/40 text-xs text-[#7F1D1D] leading-relaxed">
                      {authError}
                    </div>
                  )}

                  {authNotice && (
                    <div className="mt-4 p-3.5 rounded-lg bg-[#F2F7F4] border border-[#14532D]/40 text-xs text-[#14532D] leading-relaxed">
                      {authNotice}
                    </div>
                  )}

                  {/* Email & Password Form */}
                  <form onSubmit={handleEmailSubmit} className="mt-5 space-y-3.5">
                    {authTab === 'signup' && (
                      <div>
                        <label
                          htmlFor="auth-full-name"
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="auth-full-name"
                          type="text"
                          required
                          maxLength={80}
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          placeholder="e.g. Maya Patel"
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="auth-email"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="auth-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          placeholder="you@school.edu"
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-bold text-slate-700"
                        >
                          Password
                        </label>
                        {authTab === 'signin' && (
                          <button
                            type="button"
                            onClick={() => onResetPassword(authEmail)}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="auth-password"
                          type="password"
                          required
                          minLength={6}
                          autoComplete={authTab === 'signup' ? 'new-password' : 'current-password'}
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder={
                            authTab === 'signup' ? 'At least 6 characters' : 'Enter your password'
                          }
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="dojo-btn-primary w-full py-3 px-5 text-sm"
                    >
                      {authLoading
                        ? 'Please wait...'
                        : authTab === 'signup'
                        ? 'Create Account with Email'
                        : 'Sign In with Email'}
                    </button>
                  </form>

                  <div className="relative my-4 flex items-center">
                    <div className="flex-1 border-t border-slate-200" />
                    <span className="px-3 text-xs text-slate-400">or continue with</span>
                    <div className="flex-1 border-t border-slate-200" />
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      disabled={authLoading}
                      onClick={onGoogleAuth}
                      className="dojo-btn-secondary w-full py-2.5 px-4 text-sm flex items-center justify-center gap-2.5"
                    >
                      <svg className="w-4 h-4 shrink-0 text-indigo-600" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.74 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.88s2.59-5.88 5.76-5.88c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.78 4.14 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.22 3.2 12.55s4.01 9.35 8.97 9.35c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.48z"
                        />
                      </svg>
                      Continue with Google
                    </button>

                    <button
                      type="button"
                      onClick={onContinueAsGuest}
                      className="dojo-btn-soft w-full py-2.5 px-4 text-xs inline-flex items-center justify-center gap-2"
                    >
                      Pick Courses &amp; Preview Locally
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
                    </button>
                  </div>
                </div>

                {/* What Happens Next Preview */}
                <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    What you&apos;ll set up next
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-xs text-slate-700">
                    <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                      <span className="block text-[11px] font-bold text-indigo-600 tabular-nums">01</span>
                      Grade &amp; exam year
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80">
                      <span className="block text-[11px] font-bold text-amber-700 tabular-nums">02</span>
                      Pick HL/SL courses
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50/75 border border-emerald-200/80">
                      <span className="block text-[11px] font-bold text-emerald-700 tabular-nums">03</span>
                      Start learning
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── Mode 1B: Verify Email Screen (for new Email/Password accounts) ──
  if (mode === 'verify-email') {
    return (
      <div className="min-h-screen bg-[#F6F8FC] text-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full dojo-card overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-indigo-500 via-sky-500 to-amber-400 w-full" />
          <div className="p-8">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-5">
              Verify your email to continue
            </h1>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              We sent a verification link to{' '}
              <span className="font-bold text-slate-900">{userEmail}</span>. Click the link in your
              inbox, then confirm below to pick your IB courses and grade level.
            </p>

            {authError && (
              <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                {authError}
              </div>
            )}
            {authNotice && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
                {authNotice}
              </div>
            )}

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                disabled={authLoading}
                onClick={onCheckEmailVerified}
                className="dojo-btn-primary w-full py-3 px-4 text-sm inline-flex items-center justify-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${authLoading ? 'animate-spin' : ''}`} />
                {authLoading ? 'Checking verification...' : "I've Verified My Email — Continue"}
              </button>

              <button
                type="button"
                disabled={authLoading}
                onClick={onResendVerification}
                className="dojo-btn-secondary w-full py-2.5 px-4 text-xs"
              >
                Resend Verification Email
              </button>

              <button
                type="button"
                onClick={onSignOut}
                className="w-full py-2 text-xs font-bold text-slate-500 hover:text-indigo-600 cursor-pointer"
              >
                Sign out and use a different email
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Mode 2: 3-Step Course, Grade & Target Score Onboarding Studio ──
  return (
    <div className="min-h-screen bg-[#F6F8FC] text-slate-900 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Onboarding Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-bold text-indigo-600">
              IB Scholar · {isEditingExisting ? 'Update Study Profile' : 'New Student Setup'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
              {step === 1 && 'Tell us about your IB Diploma year'}
              {step === 2 && 'Pick your IB courses & HL / SL levels'}
              {step === 3 && 'Review your personalized study timetable'}
            </h1>
          </div>

          {isEditingExisting && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="dojo-btn-secondary px-3.5 py-2 text-xs"
            >
              Return to Workspace
            </button>
          )}
        </div>

        {/* 3-Step Progress Bar */}
        <div className="grid grid-cols-3 gap-3 mb-7">
          {[
            { num: 1 as const, label: 'Grade & Target', icon: GraduationCap },
            { num: 2 as const, label: 'Select Courses', icon: BookOpen },
            { num: 3 as const, label: 'Launch Studio', icon: Layers },
          ].map((item) => {
            const isActive = step === item.num;
            const isComplete = step > item.num;
            const Icon = item.icon;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setStep(item.num)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : isComplete
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                    isActive
                      ? 'bg-white text-indigo-600'
                      : isComplete
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isComplete ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    Step 0{item.num}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold truncate">
                    {item.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Step Content Card */}
        <div className="dojo-card overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 w-full" />
          <div className="p-6 md:p-8">
            {/* ── Step 1: Grade, Name, Exam Session & Target Score ── */}
            {step === 1 && (
              <div className="space-y-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="student-display-name"
                      className="block text-xs font-bold text-slate-700 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="student-display-name"
                      type="text"
                      maxLength={80}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g. Maya Patel"
                      className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {isSignedIn && userEmail && (
                      <p className="mt-1.5 text-xs text-emerald-700 font-medium">
                        Signed in as {userEmail} · Cloud sync active
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-700 mb-2">Current IB Grade / Year</p>
                    <div className="grid grid-cols-3 gap-2">
                      {GRADE_LEVEL_OPTIONS.map((option) => {
                        const active = gradeLevel === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setGradeLevel(option)}
                            className={`px-3 py-2.5 text-xs font-bold rounded-xl border-2 transition-all cursor-pointer ${
                              active
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50/50 hover:border-indigo-300'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-700 mb-2">Target Exam Session</p>
                  <div className="flex flex-wrap gap-2">
                    {EXAM_SESSION_OPTIONS.map((session) => {
                      const active = examSession === session;
                      return (
                        <button
                          key={session}
                          type="button"
                          onClick={() => setExamSession(session)}
                          className={`px-4 py-2.5 text-xs font-bold rounded-xl border-2 transition-all cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50/50 hover:border-indigo-300'
                          }`}
                        >
                          {session}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-50/80 to-amber-50/70 border border-indigo-200/80">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label
                      htmlFor="target-score-slider"
                      className="text-xs font-bold uppercase tracking-wider text-indigo-700"
                    >
                      Target IB Diploma Score
                    </label>
                    <span className="text-2xl font-bold text-slate-900 tabular-nums">
                      {targetScore} / 45
                    </span>
                  </div>
                  <input
                    id="target-score-slider"
                    type="range"
                    min={24}
                    max={45}
                    step={1}
                    value={targetScore}
                    onChange={(e) => setTargetScore(Number(e.target.value))}
                    className="w-full mt-3 accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-1 tabular-nums">
                    <span>24 pts (Pass)</span>
                    <span>35 pts</span>
                    <span>45 pts (Full Marks)</span>
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-indigo-900">
                    {getScoreTierDescription(targetScore)}
                  </p>
                </div>
              </div>
            )}

            {/* ── Step 2: Pick IB Courses & HL / SL Levels ── */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Selected:{' '}
                      <span className="tabular-nums text-indigo-600">
                        {selectedCourseIds.length} of {IB_SUBJECTS.length} courses
                      </span>{' '}
                      ·{' '}
                      <span className="tabular-nums">
                        {hlCount} HL / {slCount} SL
                      </span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Pick as many courses as you study — multiple courses from the same group are
                      fully supported.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={applyClassicSixPreset}
                      className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
                    >
                      Classic 6-Course Set
                    </button>
                    <button
                      type="button"
                      onClick={selectAllCourses}
                      className="dojo-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
                    >
                      Select All {IB_SUBJECTS.length}
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {SUBJECT_GROUPS.map((group) => {
                    const groupSubjects = IB_SUBJECTS.filter((s) => s.group === group.id);
                    const pickedInGroup = groupSubjects.filter((s) =>
                      selectedCourseIds.includes(s.id)
                    ).length;
                    return (
                      <div key={group.id}>
                        <div className="flex items-baseline justify-between gap-2 mb-2.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                            Group {group.id} · {group.label}
                          </p>
                          <span className="text-[11px] font-bold text-indigo-600 tabular-nums">
                            {pickedInGroup}/{groupSubjects.length} selected
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {groupSubjects.map((subject) => {
                            const isPicked = selectedCourseIds.includes(subject.id);
                            const isHl = hlCourseIds.includes(subject.id);

                            return (
                              <div
                                key={subject.id}
                                className={`rounded-2xl border-2 p-4 transition-all ${
                                  isPicked
                                    ? 'bg-indigo-50/70 border-indigo-400'
                                    : 'bg-white border-slate-200 hover:border-indigo-300'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <button
                                    type="button"
                                    onClick={() => toggleCourse(subject.id)}
                                    className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                                  >
                                    <span
                                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                        isPicked
                                          ? 'bg-indigo-600 text-white border-indigo-600'
                                          : 'bg-white border-slate-300 text-transparent'
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-sm font-bold text-slate-900 leading-snug">
                                        {subject.name}
                                      </p>
                                      <p className="text-xs text-slate-500 mt-0.5">
                                        {subject.syllabusCycle}
                                      </p>
                                    </div>
                                  </button>

                                  {isPicked && (
                                    <div className="inline-flex p-0.5 bg-white border border-slate-200 rounded-lg shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => setCourseLevel(subject.id, 'HL')}
                                        className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                                          isHl
                                            ? 'bg-indigo-600 text-white'
                                            : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                      >
                                        HL
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setCourseLevel(subject.id, 'SL')}
                                        className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                                          !isHl
                                            ? 'bg-indigo-600 text-white'
                                            : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                      >
                                        SL
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Step 3: Review & Launch ── */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Student &amp; Grade
                    </p>
                    <p className="text-base font-bold text-slate-900 mt-1">
                      {displayName.trim() || 'IBDP Scholar'}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{gradeLevel}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      Exam Session
                    </p>
                    <p className="text-base font-bold text-slate-900 mt-1">{examSession}</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {selectedCourseIds.length} courses ({hlCount} HL · {slCount} SL)
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Target Diploma Total
                    </p>
                    <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">
                      {targetScore} / 45
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">Synced to Score Planner</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Pinned to Your Course Sidebar
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedSubjects.map((subject) => {
                      const isHl = hlCourseIds.includes(subject.id);
                      return (
                        <div
                          key={subject.id}
                          className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {subject.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Group {subject.group} · {subject.syllabusCycle}
                            </p>
                          </div>
                          <span className="text-xs font-bold shrink-0 text-indigo-600 tabular-nums">
                            {isHl ? 'HL' : 'SL'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Footer Step Actions */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                  className="dojo-btn-secondary px-4 py-2.5 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                  className="dojo-btn-primary px-6 py-2.5 text-sm"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    onCompleteOnboarding({
                      displayName: displayName.trim() || 'IBDP Scholar',
                      gradeLevel,
                      examSession,
                      targetScore,
                      selectedCourseIds,
                      hlCourseIds,
                    })
                  }
                  className="dojo-btn-primary px-6 py-3 text-sm"
                >
                  {saving
                    ? 'Saving Your Timetable...'
                    : isEditingExisting
                    ? 'Save Changes & Return'
                    : 'Launch My Study Workspace'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
