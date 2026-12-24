# Firestore Security Specification (Phase 0 — Payload-First TDD)

## 1. Data Invariants & Relationship Map

- **Master Source of Truth**: `/users/{userId}` (`StudentProfile`).
  - Only the authenticated, email-verified user whose `request.auth.uid == userId` may `get`, `create`, `update`, or `delete` their own profile.
  - No `allow list` on `/users` — prevents PII scraping or user enumeration.
  - `uid` and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
- **Child Subcollection**: `/users/{userId}/progress/{progressId}` (`StudyProgress`, canonical ID `'study'`).
  - **Master Gate**: Every write and read requires the parent `/users/{userId}` document to exist (`exists(/databases/$(database)/documents/users/$(userId))`) and `request.auth.uid == userId`.
  - No `allow list` on `/users/{userId}/progress` — accessed directly via `doc(db, 'users', uid, 'progress', 'study')`.
  - All maps (`completedLessons`, `eeMilestones`, `casOutcomes`, `cardConfidence`, `quizAnswers`) and arrays (`selectedCourseIds`, `hlCourseIds`, `plannedSubjects`) have strict `.size()` upper bounds to prevent Denial-of-Wallet attacks.
- **Child Subcollection 2**: `/users/{userId}/customSets/{setId}` (`CustomStudySet`).
  - **Master Gate**: Every `get`, `list`, `create`, `update`, and `delete` requires the parent `/users/{userId}` document to exist (`exists(/databases/$(database)/documents/users/$(userId))`) and `request.auth.uid == userId`.
  - `allow list` additionally enforces `resource.data.uid == request.auth.uid` so queries must be scoped to the authenticated owner (`where('uid', '==', uid)`, `limit(25)`).
  - Strict field whitelist (`hasAll` + `hasOnly`) and array upper bounds (`summaryPoints <= 10`, `flashcards <= 20`, `quizQuestions <= 12`, `fillBlanks <= 12`, `trueFalseItems <= 12`) block oversized payloads and shadow fields.

## 2. The "Dirty Dozen+" Adversarial Payloads (All Must Return `PERMISSION_DENIED`)

1. **Unauthenticated Profile Read**: Anonymous client attempts `get /users/alice`.
2. **Cross-User PII Read**: Authenticated user `bob` attempts `get /users/alice`.
3. **Collection Enumeration / Scraping**: Authenticated user attempts `list /users`.
4. **Identity Spoofing on Create**: User `alice` creates `/users/alice` with `uid: "bob"`.
5. **Shadow Field Injection on Create**: User `alice` creates `/users/alice` with extra ghost field `isAdmin: true`.
6. **ID Poisoning**: User attempts `create /users/<150-char-or-invalid-symbol-id>`.
7. **Unverified Email Write**: User with `email_verified: false` attempts `create /users/alice`.
8. **Backdated Client Timestamp**: User `alice` sets `createdAt` or `updatedAt` to a past timestamp instead of `request.time`.
9. **Immutable Field Mutation**: User `alice` updates `/users/alice` trying to change `uid` or `createdAt`.
10. **Value / Resource Poisoning**: User `alice` updates `displayName` to a 500-char string or `targetScore` to `99` or `selectedCourseIds` to 25 items.
11. **Orphaned Progress Write (Master Gate Bypass)**: User `alice` attempts to create `/users/alice/progress/study` before `/users/alice` exists.
12. **Shadow Update on Progress**: User `alice` updates `/users/alice/progress/study` with an undeclared field `adminOverride: true` or wrong type for `tokGrade: "Z"`.
13. **Cross-User Custom Set Listing**: Authenticated user `bob` attempts `list /users/alice/customSets`.
14. **Orphaned Custom Set Write**: User `alice` attempts `create /users/alice/customSets/set_1` before `/users/alice` exists.
15. **Oversized Custom Set Array / Shadow Field**: User `alice` attempts `create /users/alice/customSets/set_1` with 50 flashcards or extra field `publicShare: true`.
