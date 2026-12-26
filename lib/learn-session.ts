/**
 * Persistent Learning Session Store (per-user & per-country in localStorage)
 * Preserves active course, sub-tab, basics tab, and current lesson across
 * page refreshes, route navigation, and sign-ins.
 */

import { getAuthUser } from './practice-later';

export interface LearnSessionState {
  koreaLevel?: string;
  koreaTab?: string;
  koreaBasicsTab?: string;
  koreaPronSubTab?: 'RULES' | 'WORDS_50' | 'QUIZ';
  koreaNumbersSubTab?: 'CHART' | 'RULES' | 'COUNTERS';
  koreaLessons?: Record<string, { lesson: number; tab: 'VOCAB' | 'GRAMMAR' }>;
  japanLevel?: string;
  japanTab?: string;
  japanBasicsSubTab?: string;
  japanLessons?: Record<string, { lesson: number; tab: 'VOCAB' | 'GRAMMAR' }>;
  updatedAt?: number;
}

const SESSION_KEY_PREFIX = 'lg_learn_session_';

function getSessionKey(): string {
  if (typeof window === 'undefined') return `${SESSION_KEY_PREFIX}guest`;
  const user = getAuthUser();
  if (user?.email) {
    return `${SESSION_KEY_PREFIX}${user.email.toLowerCase()}`;
  }
  return `${SESSION_KEY_PREFIX}guest`;
}

export function getLearnSession(): LearnSessionState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(getSessionKey());
    if (raw) {
      return JSON.parse(raw) as LearnSessionState;
    }
    // Fallback to guest session if user just logged in so they keep their current place
    const guestRaw = localStorage.getItem(`${SESSION_KEY_PREFIX}guest`);
    if (guestRaw) {
      return JSON.parse(guestRaw) as LearnSessionState;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function updateLearnSession(patch: Partial<LearnSessionState>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getLearnSession();
    const next: LearnSessionState = {
      ...current,
      ...patch,
      updatedAt: Date.now(),
    };
    const key = getSessionKey();
    localStorage.setItem(key, JSON.stringify(next));
    // Also mirror to guest key if signed in, or vice versa, for seamless continuity
    if (key !== `${SESSION_KEY_PREFIX}guest`) {
      localStorage.setItem(`${SESSION_KEY_PREFIX}guest`, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function saveLessonProgress(
  country: 'korea' | 'japan',
  level: string,
  lesson: number,
  tab: 'VOCAB' | 'GRAMMAR'
): void {
  const current = getLearnSession();
  if (country === 'korea') {
    const nextMap = { ...(current.koreaLessons || {}), [level]: { lesson, tab } };
    updateLearnSession({ koreaLessons: nextMap });
  } else {
    const nextMap = { ...(current.japanLessons || {}), [level]: { lesson, tab } };
    updateLearnSession({ japanLessons: nextMap });
  }
}

export function getSavedLessonProgress(
  country: 'korea' | 'japan',
  level: string
): { lesson: number; tab: 'VOCAB' | 'GRAMMAR' } | null {
  const current = getLearnSession();
  const map = country === 'korea' ? current.koreaLessons : current.japanLessons;
  return map?.[level] || null;
}
