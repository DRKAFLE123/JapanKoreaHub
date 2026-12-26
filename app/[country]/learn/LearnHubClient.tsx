'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { LevelHubDashboard, LevelType, LevelSubTab } from '@/components/LevelHubDashboard';
import { KoreanHubDashboard, KoreanLevelType, KoreanSubTab } from '@/components/KoreanHubDashboard';
import { getLearnSession, updateLearnSession } from '@/lib/learn-session';

type Country = 'japan' | 'korea';

interface LearnHubClientProps {
  country: Country;
  initialLevel?: string;
}

// ── SLUG & TAB MAPPINGS (JAPAN) ──────────────────────────────────
const JAPAN_LEVEL_SLUGS: Record<LevelType, string> = {
  BASICS: 'basics',
  N5: 'n5',
  N4: 'n4',
  N3: 'n3',
  N2: 'n2',
  N1: 'n1',
  JFT: 'jft',
  KANJI_1000: 'kanji-1000',
};

const JAPAN_SLUG_TO_LEVEL: Record<string, LevelType> = {
  basics: 'BASICS',
  n5: 'N5',
  n4: 'N4',
  n3: 'N3',
  n2: 'N2',
  n1: 'N1',
  jft: 'JFT',
  'jft-basic': 'JFT',
  'kanji-1000': 'KANJI_1000',
  kanji_1000: 'KANJI_1000',
};

const JAPAN_TAB_SLUGS: Record<LevelSubTab, string> = {
  VOCABULARY: 'vocabulary',
  FLASHCARDS: 'flashcards',
  LISTENING: 'listening',
  EXAM_GUIDE: 'guide',
  GRAMMAR: 'grammar',
  BASICS_VOCAB: 'kana',
  RADICALS: 'radicals',
  KANA_MATRIX: 'matrix',
  EXAMS: 'exams',
  SECTION_PRACTICE: 'practice',
};

const JAPAN_SLUG_TO_TAB: Record<string, LevelSubTab> = {
  vocabulary: 'VOCABULARY',
  flashcards: 'FLASHCARDS',
  kanji: 'FLASHCARDS',
  listening: 'LISTENING',
  guide: 'EXAM_GUIDE',
  'exam-guide': 'EXAM_GUIDE',
  grammar: 'GRAMMAR',
  kana: 'BASICS_VOCAB',
  matrix: 'KANA_MATRIX',
  radicals: 'RADICALS',
  exams: 'EXAMS',
  practice: 'SECTION_PRACTICE',
  'section-practice': 'SECTION_PRACTICE',
};

// ── SLUG & TAB MAPPINGS (KOREA) ──────────────────────────────────
const KOREAN_LEVEL_SLUGS: Record<KoreanLevelType, string> = {
  BASICS: 'basics',
  EPS: 'eps',
  EPS_MFG: 'eps-sectors',
  EPS_AGR: 'eps-agr',
  EPS_CON: 'eps-con',
  EPS_FISH: 'eps-fish',
  EPS_SAFETY: 'eps-safety',
  TOPIK1_L1: 'topik-1',
  TOPIK2: 'topik-2',
  TOPIK3: 'topik-3',
  TOPIK4: 'topik-4',
  TOPIK2_L5: 'topik-5',
  TOPIK2_L6: 'topik-6',
};

const KOREAN_SLUG_TO_LEVEL: Record<string, KoreanLevelType> = {
  basics: 'BASICS',
  eps: 'EPS',
  'eps-topik': 'EPS',
  'eps-sectors': 'EPS_MFG',
  'topik-1': 'TOPIK1_L1',
  topik1: 'TOPIK1_L1',
  'topik-2': 'TOPIK2',
  topik2: 'TOPIK2',
  'topik-3': 'TOPIK3',
  topik3: 'TOPIK3',
  'topik-4': 'TOPIK4',
  topik4: 'TOPIK4',
  'topik-5': 'TOPIK2_L5',
  topik5: 'TOPIK2_L5',
  'topik-6': 'TOPIK2_L6',
  topik6: 'TOPIK2_L6',
};

const KOREAN_TAB_SLUGS: Record<KoreanSubTab, string> = {
  VOCABULARY: 'vocabulary',
  GRAMMAR: 'grammar',
  FLASHCARDS: 'flashcards',
  LISTENING: 'listening',
  READING: 'reading',
  WRITING: 'writing',
  EPS_SECTORS: 'sectors',
  BASICS_MODULES: 'modules',
  BASICS_PROGRESS: 'progress',
  BASICS_TEST: 'placement-test',
  BASICS_ALPHABET: 'alphabet',
  GRAMMAR_100: 'grammar-100',
  COMMON_300: 'words-500',
  EXAMS: 'exams',
  EXAM_GUIDE: 'guide',
  SECTION_PRACTICE: 'practice',
};

const KOREAN_SLUG_TO_TAB: Record<string, KoreanSubTab> = {
  vocabulary: 'VOCABULARY',
  grammar: 'GRAMMAR',
  flashcards: 'FLASHCARDS',
  listening: 'LISTENING',
  reading: 'READING',
  writing: 'WRITING',
  sectors: 'EPS_SECTORS',
  modules: 'BASICS_MODULES',
  progress: 'BASICS_PROGRESS',
  'placement-test': 'BASICS_TEST',
  alphabet: 'BASICS_ALPHABET',
  'grammar-100': 'GRAMMAR_100',
  'words-500': 'COMMON_300',
  'words-300': 'COMMON_300',
  guide: 'EXAM_GUIDE',
  practice: 'SECTION_PRACTICE',
  'section-practice': 'SECTION_PRACTICE',
};

const KOREAN_BASICS_VALID_TABS: KoreanSubTab[] = [
  'BASICS_MODULES',
  'GRAMMAR_100',
  'COMMON_300',
  'BASICS_TEST',
  'BASICS_ALPHABET',
  'BASICS_PROGRESS',
];

const JAPAN_BASICS_VALID_TABS: LevelSubTab[] = ['BASICS_VOCAB', 'RADICALS'];

export default function LearnHubClient({ country, initialLevel }: LearnHubClientProps) {
  const searchParams = useSearchParams();
  const rawQueryTab = searchParams.get('tab')?.toLowerCase();
  const rawQueryLevel = searchParams.get('level')?.toLowerCase();
  const rawQuerySection = searchParams.get('section')?.toLowerCase();

  // Helper to parse Japan level from initial prop, URL query, saved session, or default
  const resolveInitialJapanLevel = (): LevelType => {
    const candidate = (initialLevel || rawQueryLevel || '').toLowerCase();
    if (candidate && JAPAN_SLUG_TO_LEVEL[candidate]) {
      return JAPAN_SLUG_TO_LEVEL[candidate];
    }
    const saved = getLearnSession().japanLevel;
    if (saved && JAPAN_LEVEL_SLUGS[saved as LevelType]) {
      return saved as LevelType;
    }
    return 'N5';
  };

  // Helper to parse Korean level from initial prop, URL query, saved session, or default (Basics first!)
  const resolveInitialKoreanLevel = (): KoreanLevelType => {
    const candidate = (initialLevel || rawQueryLevel || '').toLowerCase();
    if (candidate && KOREAN_SLUG_TO_LEVEL[candidate]) {
      return KOREAN_SLUG_TO_LEVEL[candidate];
    }
    const saved = getLearnSession().koreaLevel;
    if (saved && KOREAN_LEVEL_SLUGS[saved as KoreanLevelType]) {
      return saved as KoreanLevelType;
    }
    return 'BASICS';
  };

  const [japanLevel, setJapanLevel] = useState<LevelType>(resolveInitialJapanLevel);
  const [koreanLevel, setKoreanLevel] = useState<KoreanLevelType>(resolveInitialKoreanLevel);

  const [japanTab, setJapanTab] = useState<LevelSubTab>(() => {
    const resolvedLvl = resolveInitialJapanLevel();
    const mapped = rawQueryTab ? JAPAN_SLUG_TO_TAB[rawQueryTab] : undefined;
    if (resolvedLvl === 'BASICS') {
      return mapped && JAPAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'BASICS_VOCAB';
    }
    if (mapped && !JAPAN_BASICS_VALID_TABS.includes(mapped)) {
      return mapped;
    }
    if (!initialLevel && !rawQueryLevel && !rawQueryTab) {
      const savedTab = getLearnSession().japanTab as LevelSubTab | undefined;
      if (savedTab && !JAPAN_BASICS_VALID_TABS.includes(savedTab)) {
        return savedTab;
      }
    }
    return 'VOCABULARY';
  });

  const [koreanTab, setKoreanTab] = useState<KoreanSubTab>(() => {
    const resolvedLvl = resolveInitialKoreanLevel();
    const mapped = rawQueryTab ? KOREAN_SLUG_TO_TAB[rawQueryTab] : undefined;
    if (resolvedLvl === 'BASICS') {
      return mapped && KOREAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'BASICS_MODULES';
    }
    if (mapped && !KOREAN_BASICS_VALID_TABS.includes(mapped)) {
      return mapped;
    }
    if (!initialLevel && !rawQueryLevel && !rawQueryTab) {
      const savedTab = getLearnSession().koreaTab as KoreanSubTab | undefined;
      if (savedTab && !KOREAN_BASICS_VALID_TABS.includes(savedTab)) {
        return savedTab;
      }
    }
    return 'VOCABULARY';
  });

  // Restore exact saved level/tab after hydration when visiting /korea/learn or /japan/learn directly
  useEffect(() => {
    if (initialLevel || rawQueryLevel || rawQueryTab) return;
    const saved = getLearnSession();
    if (country === 'korea' && saved.koreaLevel && KOREAN_LEVEL_SLUGS[saved.koreaLevel as KoreanLevelType]) {
      const lvl = saved.koreaLevel as KoreanLevelType;
      setKoreanLevel(lvl);
      if (lvl === 'BASICS') {
        const t = saved.koreaTab as KoreanSubTab | undefined;
        setKoreanTab(t && KOREAN_BASICS_VALID_TABS.includes(t) ? t : 'BASICS_MODULES');
      } else {
        const t = saved.koreaTab as KoreanSubTab | undefined;
        setKoreanTab(t && !KOREAN_BASICS_VALID_TABS.includes(t) ? t : 'VOCABULARY');
      }
    } else if (country === 'japan' && saved.japanLevel && JAPAN_LEVEL_SLUGS[saved.japanLevel as LevelType]) {
      const lvl = saved.japanLevel as LevelType;
      setJapanLevel(lvl);
      if (lvl === 'BASICS') {
        const t = saved.japanTab as LevelSubTab | undefined;
        setJapanTab(t && JAPAN_BASICS_VALID_TABS.includes(t) ? t : 'BASICS_VOCAB');
      } else {
        const t = saved.japanTab as LevelSubTab | undefined;
        setJapanTab(t && !JAPAN_BASICS_VALID_TABS.includes(t) ? t : 'VOCABULARY');
      }
    }
  }, [country, initialLevel, rawQueryLevel, rawQueryTab]);

  const [japanPracticeSection, setJapanPracticeSection] = useState<string | undefined>(rawQuerySection || undefined);
  const [koreanPracticeSection, setKoreanPracticeSection] = useState<string | undefined>(rawQuerySection || undefined);

  // Keep state in sync if initialLevel prop changes
  useEffect(() => {
    if (initialLevel) {
      const s = initialLevel.toLowerCase();
      if (country === 'japan' && JAPAN_SLUG_TO_LEVEL[s]) {
        const nextLvl = JAPAN_SLUG_TO_LEVEL[s];
        setJapanLevel(nextLvl);
        if (nextLvl === 'BASICS') {
          setJapanTab((prev) => (JAPAN_BASICS_VALID_TABS.includes(prev) ? prev : 'BASICS_VOCAB'));
        }
      } else if (country === 'korea' && KOREAN_SLUG_TO_LEVEL[s]) {
        const nextLvl = KOREAN_SLUG_TO_LEVEL[s];
        setKoreanLevel(nextLvl);
        if (nextLvl === 'BASICS') {
          setKoreanTab((prev) => (KOREAN_BASICS_VALID_TABS.includes(prev) ? prev : 'BASICS_MODULES'));
        }
      }
    }
  }, [initialLevel, country]);

  // Synchronize with browser Back and Forward button navigation
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window === 'undefined') return;
      const pathname = window.location.pathname;
      const segments = pathname.split('/').filter(Boolean);
      // e.g. ['japan', 'learn', 'n3']
      if (segments[1] === 'learn') {
        const slug = segments[2] || '';
        const search = new URLSearchParams(window.location.search);
        const tabParam = search.get('tab')?.toLowerCase() || '';
        const secParam = search.get('section')?.toLowerCase() || undefined;

        if (country === 'japan') {
          const nextLvl = (slug && JAPAN_SLUG_TO_LEVEL[slug]) ? JAPAN_SLUG_TO_LEVEL[slug] : japanLevel;
          if (slug && JAPAN_SLUG_TO_LEVEL[slug]) {
            setJapanLevel(JAPAN_SLUG_TO_LEVEL[slug]);
          }
          const mapped = tabParam ? JAPAN_SLUG_TO_TAB[tabParam] : undefined;
          if (nextLvl === 'BASICS') {
            setJapanTab(mapped && JAPAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'BASICS_VOCAB');
          } else {
            setJapanTab(mapped && !JAPAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'VOCABULARY');
          }
          if (secParam) setJapanPracticeSection(secParam);
        } else {
          const nextLvl = (slug && KOREAN_SLUG_TO_LEVEL[slug]) ? KOREAN_SLUG_TO_LEVEL[slug] : koreanLevel;
          if (slug && KOREAN_SLUG_TO_LEVEL[slug]) {
            setKoreanLevel(KOREAN_SLUG_TO_LEVEL[slug]);
          }
          const mapped = tabParam ? KOREAN_SLUG_TO_TAB[tabParam] : undefined;
          if (nextLvl === 'BASICS') {
            setKoreanTab(mapped && KOREAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'BASICS_MODULES');
          } else {
            setKoreanTab(mapped && !KOREAN_BASICS_VALID_TABS.includes(mapped) ? mapped : 'VOCABULARY');
          }
          if (secParam) setKoreanPracticeSection(secParam);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [country, japanLevel, koreanLevel]);

  // Handle Japan Level switch with URL update
  const handleJapanLevelSelect = useCallback((lvl: LevelType) => {
    setJapanLevel(lvl);
    const defaultTab: LevelSubTab = lvl === 'BASICS' ? 'BASICS_VOCAB' : 'VOCABULARY';
    setJapanTab(defaultTab);
    updateLearnSession({ japanLevel: lvl, japanTab: defaultTab });

    const levelSlug = JAPAN_LEVEL_SLUGS[lvl] || 'n5';
    const targetUrl = `/${country}/learn/${levelSlug}`;
    if (typeof window !== 'undefined' && window.location.pathname !== targetUrl) {
      window.history.pushState({ level: lvl }, '', targetUrl);
    }
  }, [country]);

  // Handle Japan Sub-Tab switch with URL update
  const handleJapanTabSelect = useCallback((tab: LevelSubTab, section?: string) => {
    setJapanTab(tab);
    updateLearnSession({ japanLevel, japanTab: tab });
    if (section) setJapanPracticeSection(section);
    const levelSlug = JAPAN_LEVEL_SLUGS[japanLevel] || 'n5';
    const tabSlug = JAPAN_TAB_SLUGS[tab] || 'vocabulary';
    // Keep URL clean: omit query if default VOCABULARY or BASICS_VOCAB
    const isDefault = (japanLevel === 'BASICS' && tab === 'BASICS_VOCAB') || (japanLevel !== 'BASICS' && tab === 'VOCABULARY');
    let targetUrl = isDefault
      ? `/${country}/learn/${levelSlug}`
      : `/${country}/learn/${levelSlug}?tab=${tabSlug}`;

    if (tab === 'SECTION_PRACTICE' && (section || japanPracticeSection)) {
      const activeSec = (section || japanPracticeSection)?.toLowerCase();
      targetUrl = `/${country}/learn/${levelSlug}?tab=practice&section=${activeSec}`;
    }

    if (typeof window !== 'undefined') {
      window.history.pushState({ level: japanLevel, tab, section: section || japanPracticeSection }, '', targetUrl);
    }
  }, [country, japanLevel, japanPracticeSection]);

  // Handle Korean Level switch with URL update
  const handleKoreanLevelSelect = useCallback((lvl: KoreanLevelType) => {
    setKoreanLevel(lvl);
    const defaultTab: KoreanSubTab = lvl === 'BASICS' ? 'BASICS_MODULES' : 'VOCABULARY';
    setKoreanTab(defaultTab);
    updateLearnSession({ koreaLevel: lvl, koreaTab: defaultTab });

    const levelSlug = KOREAN_LEVEL_SLUGS[lvl] || 'eps';
    const targetUrl = `/${country}/learn/${levelSlug}`;
    if (typeof window !== 'undefined' && window.location.pathname !== targetUrl) {
      window.history.pushState({ level: lvl }, '', targetUrl);
    }
  }, [country]);

  // Handle Korean Sub-Tab switch with URL update
  const handleKoreanTabSelect = useCallback((tab: KoreanSubTab, section?: string) => {
    setKoreanTab(tab);
    updateLearnSession({ koreaLevel: koreanLevel, koreaTab: tab });
    if (section) setKoreanPracticeSection(section);
    const levelSlug = KOREAN_LEVEL_SLUGS[koreanLevel] || 'eps';
    const tabSlug = KOREAN_TAB_SLUGS[tab] || 'vocabulary';
    const isDefault = (koreanLevel === 'BASICS' && tab === 'BASICS_MODULES') || (koreanLevel !== 'BASICS' && tab === 'VOCABULARY');
    let targetUrl = isDefault
      ? `/${country}/learn/${levelSlug}`
      : `/${country}/learn/${levelSlug}?tab=${tabSlug}`;

    if (tab === 'SECTION_PRACTICE' && (section || koreanPracticeSection)) {
      const activeSec = (section || koreanPracticeSection)?.toLowerCase();
      targetUrl = `/${country}/learn/${levelSlug}?tab=practice&section=${activeSec}`;
    }

    if (typeof window !== 'undefined') {
      window.history.pushState({ level: koreanLevel, tab, section: section || koreanPracticeSection }, '', targetUrl);
    }
  }, [country, koreanLevel, koreanPracticeSection]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20 pt-0">
      {/* Main Dedicated Focus Mode Learning Canvas */}
      <main className="w-full px-1.5 sm:px-4 py-0.5 sm:py-1">
        {country === 'japan' ? (
          <LevelHubDashboard
            level={japanLevel}
            onSelectLevel={handleJapanLevelSelect}
            activeTab={japanTab}
            onTabChange={handleJapanTabSelect}
            initialPracticeSection={japanPracticeSection}
          />
        ) : (
          <KoreanHubDashboard
            level={koreanLevel}
            onSelectLevel={handleKoreanLevelSelect}
            activeTab={koreanTab}
            onTabChange={handleKoreanTabSelect}
            initialPracticeSection={koreanPracticeSection}
          />
        )}
      </main>
    </div>
  );
}
