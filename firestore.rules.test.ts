/**
 * Security Rules Verification Spec (Dirty Dozen Adversarial Test Suite)
 * Validates that DRAFT_firestore.rules / firestore.rules blocks all 12 attack vectors.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  enforcingGate: string;
}

export const DIRTY_DOZEN_TESTS: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Profile Read',
    operation: 'get',
    path: '/users/alice',
    auth: null,
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isOwner(userId) requires request.auth != null',
  },
  {
    id: 2,
    name: 'Cross-User PII Read',
    operation: 'get',
    path: '/users/alice',
    auth: { uid: 'bob', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isOwner(userId) checks request.auth.uid == userId',
  },
  {
    id: 3,
    name: 'User Collection Scraping',
    operation: 'list',
    path: '/users',
    auth: { uid: 'alice', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'allow list: if false',
  },
  {
    id: 4,
    name: 'Identity Spoofing on Profile Create',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'bob', displayName: 'Alice' },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isValidStudentProfile checks data.uid == request.auth.uid && data.uid == userId',
  },
  {
    id: 5,
    name: 'Shadow Field Injection on Create',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'alice', isAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'data.keys().hasOnly(...) rejects undeclared shadow keys',
  },
  {
    id: 6,
    name: 'Path ID Poisoning',
    operation: 'create',
    path: '/users/alice$bad!id',
    auth: { uid: 'alice$bad!id', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isValidId(userId) enforces ^[a-zA-Z0-9_\\-]+$ and <= 128 chars',
  },
  {
    id: 7,
    name: 'Unverified Email Write',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: false },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isVerifiedOwner requires request.auth.token.email_verified == true',
  },
  {
    id: 8,
    name: 'Backdated Client Timestamp',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 9,
    name: 'Immutable Field Mutation (createdAt / uid)',
    operation: 'update',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: { createdAt: 'request.time' },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'incoming().createdAt == existing().createdAt && affectedKeys().hasOnly(...)',
  },
  {
    id: 10,
    name: 'Value & Resource Poisoning (Score > 45 / Oversized Display Name)',
    operation: 'update',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: { targetScore: 99, displayName: 'A'.repeat(200) },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isValidStudentProfile enforces displayName.size() <= 80 and targetScore <= 45',
  },
  {
    id: 11,
    name: 'Orphaned Progress Write (Master Gate Bypass)',
    operation: 'create',
    path: '/users/alice/progress/study',
    auth: { uid: 'alice', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'exists/existsAfter(/databases/$(database)/documents/users/$(userId))',
  },
  {
    id: 12,
    name: 'Shadow Update & Invalid Enum on Progress',
    operation: 'update',
    path: '/users/alice/progress/study',
    auth: { uid: 'alice', email_verified: true },
    payload: { tokGrade: 'Z', ghostFlag: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isValidStudyProgress enforces tokGrade in [A..E] and hasOnly(...)',
  },
  {
    id: 13,
    name: 'Cross-User Custom Study Set Listing',
    operation: 'list',
    path: '/users/alice/customSets',
    auth: { uid: 'bob', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isOwner(userId) && resource.data.uid == request.auth.uid',
  },
  {
    id: 14,
    name: 'Orphaned Custom Study Set Create',
    operation: 'create',
    path: '/users/alice/customSets/set_1',
    auth: { uid: 'alice', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'exists(/databases/$(database)/documents/users/$(userId))',
  },
  {
    id: 15,
    name: 'Oversized Custom Study Set Payload / Shadow Field',
    operation: 'create',
    path: '/users/alice/customSets/set_1',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'alice', publicShare: true, flashcardsCount: 50 },
    expectedResult: 'PERMISSION_DENIED',
    enforcingGate: 'isValidCustomStudySet enforces hasOnly(...) and flashcards.size() <= 20',
  },
];
