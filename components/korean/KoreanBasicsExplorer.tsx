'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2, Search, Eye, EyeOff,
  CheckCircle2, RotateCcw, Calendar
} from 'lucide-react';
import { getLearnSession, updateLearnSession } from '@/lib/learn-session';
import { playKoreanAudio as speakKoreanAudio } from '@/lib/tts-player';
import {
  KOREAN_CONSONANTS,
  KOREAN_VOWELS,
  KOREAN_PRONUNCIATION_CHAPTERS,
  PRONUNCIATION_50_WORDS,
  PRONUNCIATION_QUIZ_10,
  BASICS_TOPIK1_STUDY_PLAN,
  KOREAN_NUMBER_RULES,
  KOREAN_NUMBERS_LIST,
  KOREAN_COUNTERS_LIST,
  type HangulLetterItem,
} from '@/lib/korean-basics-data';

export type BasicsExplorerTab =
  | 'CONSONANTS'
  | 'VOWELS'
  | 'SYLLABLE_CHART'
  | 'PRONUNCIATION'
  | 'NUMBERS'
  | 'STUDY_PLAN';

export interface KoreanBasicsExplorerProps {
  initialTab?: BasicsExplorerTab;
  activeTabOverride?: BasicsExplorerTab;
  onTabChange?: (tab: BasicsExplorerTab) => void;
  onOpenBasicsNav?: (navKey: string) => void;
  hideSectionNav?: boolean;
}

const BASIC_CONSONANT_MATRIX = [
  { char: 'ㄱ', initIdx: 0, rom: 'g' },
  { char: 'ㄴ', initIdx: 2, rom: 'n' },
  { char: 'ㄷ', initIdx: 3, rom: 'd' },
  { char: 'ㄹ', initIdx: 5, rom: 'r' },
  { char: 'ㅁ', initIdx: 6, rom: 'm' },
  { char: 'ㅂ', initIdx: 7, rom: 'b' },
  { char: 'ㅅ', initIdx: 9, rom: 's' },
  { char: 'ㅇ', initIdx: 11, rom: '-' },
  { char: 'ㅈ', initIdx: 12, rom: 'j' },
  { char: 'ㅊ', initIdx: 14, rom: 'ch' },
  { char: 'ㅋ', initIdx: 15, rom: 'k' },
  { char: 'ㅌ', initIdx: 16, rom: 't' },
  { char: 'ㅍ', initIdx: 17, rom: 'p' },
  { char: 'ㅎ', initIdx: 18, rom: 'h' },
];

const DOUBLE_CONSONANT_MATRIX = [
  { char: 'ㄲ', initIdx: 1, rom: 'kk' },
  { char: 'ㄸ', initIdx: 4, rom: 'tt' },
  { char: 'ㅃ', initIdx: 8, rom: 'pp' },
  { char: 'ㅆ', initIdx: 10, rom: 'ss' },
  { char: 'ㅉ', initIdx: 13, rom: 'jj' },
];

const BASIC_VOWEL_MATRIX = [
  { label: 'ㅏ(a)', vIdx: 0 },
  { label: 'ㅑ(ya)', vIdx: 2 },
  { label: 'ㅓ(eo)', vIdx: 4 },
  { label: 'ㅕ(yeo)', vIdx: 6 },
  { label: 'ㅗ(o)', vIdx: 8 },
  { label: 'ㅛ(yo)', vIdx: 12 },
  { label: 'ㅜ(u)', vIdx: 13 },
  { label: 'ㅠ(yu)', vIdx: 17 },
  { label: 'ㅡ(eu)', vIdx: 18 },
  { label: 'ㅣ(i)', vIdx: 20 },
];

const COMPOUND_VOWEL_MATRIX = [
  { label: 'ㅐ(ae)', vIdx: 1 },
  { label: 'ㅒ(yae)', vIdx: 3 },
  { label: 'ㅔ(e)', vIdx: 5 },
  { label: 'ㅖ(ye)', vIdx: 7 },
  { label: 'ㅘ(wa)', vIdx: 9 },
  { label: 'ㅙ(wae)', vIdx: 10 },
  { label: 'ㅚ(oe)', vIdx: 11 },
  { label: 'ㅝ(wo)', vIdx: 14 },
  { label: 'ㅞ(we)', vIdx: 15 },
  { label: 'ㅟ(wi)', vIdx: 16 },
  { label: 'ㅢ(ui)', vIdx: 19 },
];

export const KoreanBasicsExplorer: React.FC<KoreanBasicsExplorerProps> = ({
  initialTab,
  activeTabOverride,
  onTabChange,
  onOpenBasicsNav,
  hideSectionNav = false,
}) => {
  const [activeTab, setActiveTab] = useState<BasicsExplorerTab>(initialTab || 'CONSONANTS');
  const currentTab: BasicsExplorerTab = activeTabOverride ?? activeTab;
  const selectTab = (tab: BasicsExplorerTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };
  const [activeChar, setActiveChar] = useState<string | null>(null);

  // Global Hide Meanings toggle (like Japanese VocabularyExplorer)
  const [hideMeanings, setHideMeanings] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  // Syllable Matrix Filter
  const [matrixFilter, setMatrixFilter] = useState<'BASIC' | 'DOUBLE' | 'COMPOUND'>('BASIC');

  // Pronunciation sub-view & quiz state
  const [pronSubTab, setPronSubTab] = useState<'RULES' | 'WORDS_50' | 'QUIZ'>('RULES');
  const [pronSearch, setPronSearch] = useState<string>('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Korean Numbers sub-view state
  const [numbersSubTab, setNumbersSubTab] = useState<'CHART' | 'RULES' | 'COUNTERS'>('CHART');
  const [counterSystemFilter, setCounterSystemFilter] = useState<'ALL' | 'NATIVE' | 'SINO'>('ALL');
  const hasRestoredBasicsRef = React.useRef(false);

  useEffect(() => {
    const saved = getLearnSession();
    if (!initialTab && saved.koreaBasicsTab) {
      const valid: BasicsExplorerTab[] = ['CONSONANTS', 'VOWELS', 'SYLLABLE_CHART', 'PRONUNCIATION', 'NUMBERS', 'STUDY_PLAN'];
      if (valid.includes(saved.koreaBasicsTab as BasicsExplorerTab)) {
        setActiveTab(saved.koreaBasicsTab as BasicsExplorerTab);
      }
    }
    if (saved.koreaPronSubTab) setPronSubTab(saved.koreaPronSubTab);
    if (saved.koreaNumbersSubTab) setNumbersSubTab(saved.koreaNumbersSubTab);
    hasRestoredBasicsRef.current = true;
  }, [initialTab]);

  useEffect(() => {
    if (!hasRestoredBasicsRef.current) return;
    updateLearnSession({
      koreaBasicsTab: currentTab,
      koreaPronSubTab: pronSubTab,
      koreaNumbersSubTab: numbersSubTab,
    });
  }, [currentTab, pronSubTab, numbersSubTab]);

  const playKoreanAudio = (text: string) => {
    speakKoreanAudio(text);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleGlobalHide = () => {
    setHideMeanings((prev) => !prev);
    setRevealedIds(new Set());
  };

  const renderHideMeaningsButton = () => (
    <button
      type="button"
      onClick={handleToggleGlobalHide}
      className={`text-[11px] font-bold flex items-center gap-1 cursor-pointer px-2.5 py-1 rounded-xl border transition-all shrink-0 ${
        hideMeanings
          ? 'bg-amber-100 text-amber-950 border-amber-300 shadow-2xs'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
      }`}
      title={hideMeanings ? 'Click to show all meanings' : 'Hide meanings while reading to self-test'}
    >
      {hideMeanings ? (
        <>
          <EyeOff className="w-3.5 h-3.5 text-amber-800" />
          <span>Hidden</span>
        </>
      ) : (
        <>
          <Eye className="w-3.5 h-3.5 text-slate-600" />
          <span>Hide meanings</span>
        </>
      )}
    </button>
  );

  // Filtered 50 Pronunciation Words
  const filteredPron50 = useMemo(() => {
    const q = pronSearch.toLowerCase().trim();
    if (!q) return PRONUNCIATION_50_WORDS;
    return PRONUNCIATION_50_WORDS.filter(
      (w) =>
        w.written.includes(q) ||
        w.spoken.includes(q) ||
        w.nepaliPron.toLowerCase().includes(q) ||
        w.meaningEn.toLowerCase().includes(q) ||
        w.meaningNp.toLowerCase().includes(q) ||
        w.rule.toLowerCase().includes(q)
    );
  }, [pronSearch]);

  const playLetterSound = (item: HangulLetterItem) => {
    setActiveChar(item.char);
    const letterSpeech = item.name.split('(')[0].trim() || item.char;
    playKoreanAudio(letterSpeech);
  };

  const renderHangulSection = (items: HangulLetterItem[], accentColor: string) => {
    return (
      <>
        {/* Desktop: Clean Table Column Format */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-900 font-black">
                <th className="py-2.5 px-3.5 whitespace-nowrap">वर्ण (Letter)</th>
                <th className="py-2.5 px-3.5 whitespace-nowrap">नाम र उच्चारण (Name)</th>
                <th className="py-2.5 px-3.5 whitespace-nowrap">नेपाली ध्वनि</th>
                <th className="py-2.5 px-3.5">उच्चारण नियम (Rule)</th>
                <th className="py-2.5 px-3.5 whitespace-nowrap text-right">उदाहरण (Example)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {items.map((item) => {
                const isActive = activeChar === item.char;
                const isHidden = hideMeanings && !revealedIds.has(`char-${item.char}`);
                const sampleWordKo = item.sampleWord.split(' ')[0] || item.char;

                return (
                  <tr
                    key={item.char}
                    className={`transition-colors ${
                      isActive ? 'bg-emerald-50/70' : 'hover:bg-slate-50/60'
                    }`}
                  >
                    {/* 1. Letter Tile + Letter Pronunciation */}
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => playLetterSound(item)}
                        className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                            : `bg-slate-50 ${accentColor} border-slate-200 hover:bg-emerald-50 hover:border-emerald-300`
                        }`}
                        title={`Listen letter: ${item.name.split('(')[0].trim()}`}
                      >
                        <span className="font-kr text-xl font-black leading-none">{item.char}</span>
                        <Volume2 className="w-3.5 h-3.5 opacity-80" />
                      </button>
                    </td>

                    {/* 2. Letter Name & Romanization */}
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <div className="font-black text-slate-900">{item.name}</div>
                      <div className="text-[11px] font-mono font-bold text-slate-500">[{item.romanization}]</div>
                    </td>

                    {/* 3. Nepali Sound */}
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      {isHidden ? (
                        <button
                          type="button"
                          onClick={() => toggleReveal(`char-${item.char}`)}
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" /> अर्थ
                        </button>
                      ) : (
                        <span className="font-black text-emerald-700 text-sm">{item.nepaliSound}</span>
                      )}
                    </td>

                    {/* 4. Nepali Pronunciation Rule */}
                    <td className="py-2.5 px-3.5 text-xs font-medium text-slate-700 leading-relaxed">
                      {isHidden ? '—' : item.tipNp}
                    </td>

                    {/* 5. Example Word + Speaker Icon on Right */}
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {isHidden ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(`char-${item.char}`)}
                            className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold cursor-pointer"
                          >
                            अर्थ हेर्नुहोस्
                          </button>
                        ) : (
                          <span className="text-xs font-extrabold text-slate-800">{item.sampleMeaningNp}</span>
                        )}
                        <button
                          type="button"
                          onClick={() => playKoreanAudio(sampleWordKo)}
                          className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-all cursor-pointer shrink-0"
                          title={`Listen word: ${sampleWordKo}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile: Clean Single-Column Stack */}
        <div className="md:hidden grid grid-cols-1 gap-2.5">
          {items.map((item) => {
            const isActive = activeChar === item.char;
            const isHidden = hideMeanings && !revealedIds.has(`char-${item.char}`);
            const sampleWordKo = item.sampleWord.split(' ')[0] || item.char;

            return (
              <div
                key={item.char}
                className={`p-3 rounded-xl border transition-all space-y-2 ${
                  isActive
                    ? 'bg-emerald-50 border-emerald-500'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => playLetterSound(item)}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl font-black font-kr border transition-all cursor-pointer shrink-0 ${
                        isActive
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : `bg-slate-50 ${accentColor} border-slate-200`
                      }`}
                      title={`Listen letter: ${item.name.split('(')[0].trim()}`}
                    >
                      {item.char}
                    </button>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-slate-900 truncate">{item.name}</div>
                      <div className="text-[11px] font-mono font-bold text-slate-500">[{item.romanization}]</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => playLetterSound(item)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                    title="Listen letter sound"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>अक्षर</span>
                  </button>
                </div>

                {isHidden ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(`char-${item.char}`)}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3 h-3" />
                    <span>ध्वनि र अर्थ हेर्नुहोस्</span>
                  </button>
                ) : (
                  <div className="pt-1.5 border-t border-slate-100 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-emerald-700">ध्वनि: {item.nepaliSound}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800">{item.sampleMeaningNp}</span>
                        <button
                          type="button"
                          onClick={() => playKoreanAudio(sampleWordKo)}
                          className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 cursor-pointer shrink-0"
                          title={`Listen word: ${sampleWordKo}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{item.tipNp}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  };

  const renderMeaningWithSpeaker = (
    id: string,
    romanization: string,
    meaningEn: string,
    meaningNp: string,
    audioText: string,
    extraRight?: React.ReactNode
  ) => {
    const isHidden = hideMeanings && !revealedIds.has(id);

    return (
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="min-w-0 flex-1">
          {isHidden ? (
            <button
              type="button"
              onClick={() => toggleReveal(id)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
              title="Click to reveal meaning"
            >
              <Eye className="w-3 h-3 text-slate-600" />
              <span>Meaning</span>
            </button>
          ) : (
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black text-slate-900">🇳🇵 {meaningNp}</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-600">{meaningEn}</span>
                {hideMeanings && (
                  <button
                    type="button"
                    onClick={() => toggleReveal(id)}
                    className="text-[10px] text-slate-400 hover:text-slate-700 hover:underline cursor-pointer"
                  >
                    (hide)
                  </button>
                )}
              </div>
              {romanization && (
                <div className="text-[10px] font-mono text-emerald-700 font-bold">({romanization})</div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {extraRight}
          <button
            type="button"
            onClick={() => playKoreanAudio(audioText)}
            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-all cursor-pointer shrink-0"
            title="Listen Korean pronunciation"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full font-sans space-y-3 pt-0">
      {/* ── CLEAN RESPONSIVE NAVIGATION (only shown when standalone) ── */}
      {!hideSectionNav && (
      <div className="bg-white border border-slate-200 p-2 rounded-2xl shadow-xs flex items-center justify-between gap-2">
        {/* Mobile Section Dropdown */}
        <div className="md:hidden flex-1 min-w-0">
          <select
            aria-label="Korean Basics Section"
            value={currentTab}
            onChange={(e) => selectTab(e.target.value as BasicsExplorerTab)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-black text-slate-900 focus:outline-none focus:border-emerald-600 cursor-pointer"
          >
            {([
              { id: 'CONSONANTS', label: 'ㄱ Consonants (19)' },
              { id: 'VOWELS', label: 'ㅏ Vowels (21)' },
              { id: 'SYLLABLE_CHART', label: '🔤 Syllable Chart' },
              { id: 'PRONUNCIATION', label: '📜 Pronunciation Rules' },
              { id: 'NUMBERS', label: '🔢 Korean Numbers' },
              { id: 'STUDY_PLAN', label: '🗓️ Study Guide' },
            ] as { id: BasicsExplorerTab; label: string }[]).map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Pills */}
        <div className="hidden md:flex items-center gap-1.5 overflow-x-auto scrollbar-thin pb-0.5">
          {([
            { id: 'CONSONANTS', label: 'ㄱ Consonants (19)' },
            { id: 'VOWELS', label: 'ㅏ Vowels (21)' },
            { id: 'SYLLABLE_CHART', label: '🔤 Syllable Chart' },
            { id: 'PRONUNCIATION', label: '📜 Pronunciation Rules' },
            { id: 'NUMBERS', label: '🔢 Korean Numbers' },
            { id: 'STUDY_PLAN', label: '🗓️ Study Guide' },
          ] as { id: BasicsExplorerTab; label: string }[]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                currentTab === tab.id
                  ? 'bg-emerald-600 text-white font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hide Meaning Toggle Button at Top (like Japanese) */}
        <button
          type="button"
          onClick={handleToggleGlobalHide}
          className={`text-xs font-extrabold flex items-center gap-1.5 cursor-pointer px-2.5 sm:px-3 py-1.5 rounded-xl border transition-all shrink-0 ${
            hideMeanings
              ? 'bg-amber-100 text-amber-950 border-amber-300 shadow-2xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
          }`}
          title={hideMeanings ? 'Click to show all meanings' : 'Hide meanings while reading to self-test'}
        >
          {hideMeanings ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-amber-800" />
              <span className="hidden sm:inline">Meanings Hidden</span>
              <span className="sm:hidden">Hidden</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden sm:inline">Hide Meanings</span>
              <span className="sm:hidden">Hide</span>
            </>
          )}
        </button>
      </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 1: CONSONANTS (14 BASIC + 5 DOUBLE)
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'CONSONANTS' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="text-xs font-black text-emerald-700">
              Korean Consonants — 자음 (14 Basic + 5 Double)
            </div>
            {hideSectionNav && renderHideMeaningsButton()}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
              14 Basic Consonants (आधारभूत व्यञ्जन वर्ण)
            </h3>
            {renderHangulSection(
              KOREAN_CONSONANTS.filter((c) => c.category === 'BASIC_CONSONANT'),
              'text-emerald-700'
            )}
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-700">
              5 Double / Tense Consonants (쌍자음 — कडा व्यञ्जन)
            </h3>
            {renderHangulSection(
              KOREAN_CONSONANTS.filter((c) => c.category === 'DOUBLE_CONSONANT'),
              'text-amber-700'
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 2: VOWELS (10 BASIC + 11 COMPOUND)
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'VOWELS' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="text-xs font-black text-blue-700">
              Korean Vowels — 모음 (10 Basic + 11 Compound)
            </div>
            {hideSectionNav && renderHideMeaningsButton()}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
              10 Basic Vowels (आधारभूत स्वर वर्ण)
            </h3>
            {renderHangulSection(
              KOREAN_VOWELS.filter((v) => v.category === 'BASIC_VOWEL'),
              'text-blue-700'
            )}
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-indigo-700">
              11 Compound / Diphthong Vowels (संयुक्त स्वर वर्ण)
            </h3>
            {renderHangulSection(
              KOREAN_VOWELS.filter((v) => v.category === 'COMPOUND_VOWEL'),
              'text-indigo-700'
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 3: CLEAN LIGHT-MODE SYLLABLE COMBINATION CHART
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'SYLLABLE_CHART' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="text-xs font-black text-emerald-700">
              Syllable Chart (자음 + 모음 결합표)
            </div>
            <div className="md:hidden">
              <select
                aria-label="Syllable Matrix Type"
                value={matrixFilter}
                onChange={(e) => setMatrixFilter(e.target.value as 'BASIC' | 'DOUBLE' | 'COMPOUND')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
              >
                <option value="BASIC">Basic (14×10)</option>
                <option value="DOUBLE">Double (5×10)</option>
                <option value="COMPOUND">Compound Vowels</option>
              </select>
            </div>
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {([
                { id: 'BASIC', label: 'Basic (14×10)' },
                { id: 'DOUBLE', label: 'Double (5×10)' },
                { id: 'COMPOUND', label: 'Compound Vowels' },
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMatrixFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer transition-all ${
                    matrixFilter === f.id
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            {(() => {
              const consonants = matrixFilter === 'DOUBLE' ? DOUBLE_CONSONANT_MATRIX : BASIC_CONSONANT_MATRIX;
              const vowels = matrixFilter === 'COMPOUND' ? COMPOUND_VOWEL_MATRIX : BASIC_VOWEL_MATRIX;
              return (
                <table className="w-full text-center border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-emerald-800 font-black">
                      <th className="p-2 border-r border-slate-200">C \ V</th>
                      {vowels.map((v) => (
                        <th key={v.vIdx} className="p-2 min-w-[46px]">{v.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {consonants.map((c) => (
                      <tr key={c.char} className="hover:bg-slate-50/70">
                        <td className="p-2 border-r border-slate-200 bg-slate-50 font-black text-emerald-700">
                          {c.char} <span className="text-[10px] font-mono text-slate-400">({c.rom})</span>
                        </td>
                        {vowels.map((v) => {
                          const syllable = String.fromCharCode(0xac00 + c.initIdx * 588 + v.vIdx * 28);
                          return (
                            <td key={v.vIdx} className="p-1">
                              <button
                                type="button"
                                onClick={() => playKoreanAudio(syllable)}
                                className="w-full py-2 px-1 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-slate-900 font-black text-sm cursor-pointer transition-all active:scale-95"
                                title={`Listen: ${syllable}`}
                              >
                                {syllable}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })()}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 4: COMPLETE PRONUNCIATION RULES (발음 규칙 + 50 WORDS + QUIZ)
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'PRONUNCIATION' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          {/* Header + Sub-mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black text-emerald-700">
                उच्चारणका सम्पूर्ण नियमहरू (발음 규칙)
              </div>
              <div className="md:hidden">{hideSectionNav && renderHideMeaningsButton()}</div>
            </div>

            <div className="md:hidden">
              <select
                aria-label="Pronunciation Sub-Section"
                value={pronSubTab}
                onChange={(e) => setPronSubTab(e.target.value as 'RULES' | 'WORDS_50' | 'QUIZ')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
              >
                <option value="RULES">📖 नियम गाइड (०–५)</option>
                <option value="WORDS_50">🔤 ५० महत्त्वपूर्ण शब्द</option>
                <option value="QUIZ">🎯 १० प्रश्न टेस्ट</option>
              </select>
            </div>
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                {([
                  { id: 'RULES', label: '📖 नियम गाइड (०–५)' },
                  { id: 'WORDS_50', label: '🔤 ५० महत्त्वपूर्ण शब्द' },
                  { id: 'QUIZ', label: '🎯 १० प्रश्न टेस्ट' },
                ] as const).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setPronSubTab(sub.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-all ${
                      pronSubTab === sub.id
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
              {hideSectionNav && renderHideMeaningsButton()}
            </div>
          </div>

          {/* SUB-TAB A: FULL 5-CHAPTER PRONUNCIATION GUIDE */}
          {pronSubTab === 'RULES' && (
            <div className="space-y-6">
              {KOREAN_PRONUNCIATION_CHAPTERS.map((chap) => (
                <div key={chap.id} className="border border-slate-200 rounded-2xl p-4 sm:p-5 bg-slate-50/50 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-black uppercase mb-1">
                        {chap.badge}
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-slate-900">{chap.titleNp}</h3>
                      <p className="text-[11px] font-semibold text-slate-500">{chap.titleEn}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 space-y-1">
                    <p className="text-xs font-bold text-slate-800 leading-relaxed">🇳🇵 {chap.summaryNp}</p>
                    <p className="text-[11px] text-slate-500">{chap.summaryEn}</p>
                  </div>

                  {/* Chapter 0: Clean Google / LLM Style Start-Middle-Final Table */}
                  {chap.positionalRules && (
                    <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-2xs">
                      <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-900 font-black">
                            <th className="py-3 px-3.5 whitespace-nowrap">व्यञ्जन (वर्ण)</th>
                            <th className="py-3 px-3.5 whitespace-nowrap">सुरुमा आउँदा</th>
                            <th className="py-3 px-3.5 whitespace-nowrap">बीचमा आउँदा</th>
                            <th className="py-3 px-3.5 whitespace-nowrap">तल / अन्तिममा आउँदा (फाच्छिम)</th>
                            <th className="py-3 px-3.5 min-w-[260px]">उदाहरण (सुरु · बीच · अन्तिम)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80">
                          {chap.positionalRules.map((row) => (
                            <tr key={row.char} className="hover:bg-slate-50/60 transition-colors align-top">
                              <td className="py-3 px-3.5 font-kr font-black text-base text-slate-900 whitespace-nowrap">
                                {row.char}
                              </td>
                              <td className="py-3 px-3.5 font-extrabold text-slate-900">
                                {row.suruma}
                              </td>
                              <td className="py-3 px-3.5 font-extrabold text-slate-900">
                                {row.bichma}
                              </td>
                              <td className="py-3 px-3.5 font-extrabold text-emerald-800">
                                {row.lastma}
                              </td>
                              <td className="py-3 px-3.5">
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-700">
                                  {row.examples.map((ex, eIdx) => {
                                    const exId = `pos-tbl-${row.char}-${eIdx}`;
                                    const isHidden = hideMeanings && !revealedIds.has(exId);
                                    return (
                                      <span key={exId} className="inline-flex items-center gap-1">
                                        {eIdx > 0 && <span className="text-slate-300 font-bold mr-1">·</span>}
                                        <span className="font-kr font-black text-slate-900">{ex.word}</span>
                                        {isHidden ? (
                                          <button
                                            type="button"
                                            onClick={() => toggleReveal(exId)}
                                            className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-700 cursor-pointer"
                                          >
                                            <Eye className="w-3 h-3 inline" />
                                          </button>
                                        ) : (
                                          <span className="text-slate-600">
                                            (<em className="not-italic font-semibold text-slate-800">{ex.reading}</em> = {ex.meaning})
                                          </span>
                                        )}
                                        <button
                                          type="button"
                                          onClick={() => playKoreanAudio(ex.word)}
                                          className="p-0.5 rounded text-emerald-700 hover:text-white hover:bg-emerald-600 transition-colors cursor-pointer"
                                          title={`Listen ${ex.word}`}
                                        >
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </span>
                                    );
                                  })}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Chapter 1: 7 Basic Batchim Table */}
                  {chap.batchimTable && (
                    <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-emerald-50 text-emerald-900 font-black border-b border-slate-200">
                            <th className="p-2.5">फाच्छिममा आउने वर्ण</th>
                            <th className="p-2.5">उच्चारण ध्वनि</th>
                            <th className="p-2.5">नेपाली ध्वनि</th>
                            <th className="p-2.5">उदाहरण (सुन्न स्पिकर थिच्नुहोस्)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {chap.batchimTable.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50">
                              <td className="p-2.5 font-kr font-black text-slate-900">{row.letters}</td>
                              <td className="p-2.5 font-mono font-black text-emerald-700">{row.sound}</td>
                              <td className="p-2.5 font-black text-amber-800">{row.nepaliSound}</td>
                              <td className="p-2.5">
                                <div className="flex flex-wrap gap-2">
                                  {row.examples.map((ex, eIdx) => {
                                    const exId = `batchim-${rIdx}-${eIdx}`;
                                    const isHidden = hideMeanings && !revealedIds.has(exId);
                                    return (
                                      <div
                                        key={eIdx}
                                        className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200"
                                      >
                                        <span className="font-kr font-black text-slate-900">{ex.written}</span>
                                        <span className="text-emerald-700 font-bold">→ {ex.spoken}</span>
                                        {isHidden ? (
                                          <button
                                            type="button"
                                            onClick={() => toggleReveal(exId)}
                                            className="px-1.5 py-0.5 rounded bg-slate-200 text-[10px] font-bold cursor-pointer"
                                          >
                                            <Eye className="w-3 h-3 inline" />
                                          </button>
                                        ) : (
                                          <span className="text-[11px] font-bold text-slate-700">
                                            ({ex.nepaliPron} • {ex.meaningNp})
                                          </span>
                                        )}
                                        <button
                                          type="button"
                                          onClick={() => playKoreanAudio(ex.written)}
                                          className="p-1 rounded bg-emerald-100 hover:bg-emerald-600 text-emerald-700 hover:text-white cursor-pointer"
                                          title="Listen"
                                        >
                                          <Volume2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Chapters 2-5 SubSections */}
                  {chap.subSections && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {chap.subSections.map((sub) => (
                        <div key={sub.id} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5 shadow-2xs">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-xs sm:text-sm font-black text-slate-900">{sub.titleNp}</h4>
                              <p className="text-[10px] font-semibold text-slate-500">{sub.titleEn}</p>
                            </div>
                            {sub.formula && (
                              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-mono font-bold shrink-0">
                                {sub.formula}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">{sub.descriptionNp}</p>

                          {/* Examples */}
                          <div className="space-y-1.5">
                            {sub.examples.map((ex, eIdx) => {
                              const exId = `pron-${sub.id}-${eIdx}`;
                              return (
                                <div key={eIdx} className="p-2 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="font-kr font-black text-sm text-slate-900">{ex.written}</span>
                                      <span className="text-xs font-black text-emerald-700">→ {ex.spoken}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {hideMeanings && !revealedIds.has(exId) ? (
                                        <button
                                          type="button"
                                          onClick={() => toggleReveal(exId)}
                                          className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 text-[10px] font-extrabold cursor-pointer flex items-center gap-1"
                                        >
                                          <Eye className="w-3 h-3" />
                                          <span>Meaning</span>
                                        </button>
                                      ) : (
                                        <span className="text-[11px] font-bold text-slate-700">
                                          {ex.nepaliPron} ({ex.meaningNp})
                                        </span>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => playKoreanAudio(ex.written)}
                                        className="p-1 rounded-md bg-emerald-100 hover:bg-emerald-600 text-emerald-700 hover:text-white cursor-pointer"
                                        title="Listen"
                                      >
                                        <Volume2 className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                  {ex.noteNp && (
                                    <div className="text-[10px] font-bold text-amber-800">💡 {ex.noteNp}</div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Exceptions Box */}
                          {sub.exceptions && (
                            <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5">
                              <div className="text-[11px] font-black text-amber-950">⚠️ {sub.exceptions.titleNp}</div>
                              <p className="text-[11px] text-amber-900">{sub.exceptions.descriptionNp}</p>
                              <div className="space-y-1">
                                {sub.exceptions.items.map((exc, xIdx) => (
                                  <div key={xIdx} className="flex items-center justify-between gap-2 bg-white/80 px-2 py-1 rounded border border-amber-200/70 text-xs">
                                    <div>
                                      <span className="font-kr font-black text-slate-900">{exc.written}</span>{' '}
                                      <span className="font-black text-emerald-700">→ {exc.spoken}</span>{' '}
                                      <span className="text-[11px] text-slate-700">({exc.nepaliPron} • {exc.meaningNp})</span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => playKoreanAudio(exc.written)}
                                      className="p-1 rounded bg-amber-100 hover:bg-emerald-600 text-amber-900 hover:text-white cursor-pointer"
                                    >
                                      <Volume2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* SUB-TAB B: 50 IMPORTANT EPS-TOPIK / TOPIK I PRONUNCIATION WORDS */}
          {pronSubTab === 'WORDS_50' && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search 50 words by Hangul, Nepali, English, or Rule..."
                  value={pronSearch}
                  onChange={(e) => setPronSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[620px] overflow-y-auto pr-1">
                {filteredPron50.map((w) => (
                  <div key={w.id} className="p-3 bg-slate-50/70 border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-black text-slate-400">{w.id}.</span>
                        <span className="text-base font-black font-kr text-slate-900">{w.written}</span>
                        <span className="text-xs font-black text-emerald-700">→ {w.spoken}</span>
                      </div>
                      <div className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 inline-block px-1.5 py-0.5 rounded">
                        {w.rule}
                      </div>
                    </div>

                    <div className="text-right shrink-0 max-w-[55%]">
                      {renderMeaningWithSpeaker(
                        `p50-${w.id}`,
                        w.nepaliPron,
                        w.meaningEn,
                        w.meaningNp,
                        w.written
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB C: 10-QUESTION PRONUNCIATION QUIZ */}
          {pronSubTab === 'QUIZ' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="text-xs font-black text-emerald-900">
                  🎯 उच्चारण नियम अभ्यास क्विज (१० प्रश्न) — Score:{' '}
                  {Object.entries(quizAnswers).filter(([qid, ans]) => {
                    const q = PRONUNCIATION_QUIZ_10.find((item) => item.id === Number(qid));
                    return q && q.correctIndex === ans;
                  }).length}{' '}
                  / {PRONUNCIATION_QUIZ_10.length}
                </div>
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-800 text-xs font-black flex items-center gap-1 cursor-pointer hover:bg-emerald-100"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PRONUNCIATION_QUIZ_10.map((q) => {
                  const chosen = quizAnswers[q.id];
                  const answered = chosen !== undefined;
                  return (
                    <div key={q.id} className="p-4 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-slate-900">
                          {q.id}. {q.questionNp}
                        </span>
                        <button
                          type="button"
                          onClick={() => playKoreanAudio(q.word)}
                          className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-600 text-emerald-700 hover:text-white cursor-pointer shrink-0"
                          title="Listen word"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === q.correctIndex;
                          const isChosen = chosen === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                              className={`p-2 rounded-xl text-xs font-black border text-left cursor-pointer transition-all ${
                                answered
                                  ? isCorrect
                                    ? 'bg-emerald-600 text-white border-emerald-500'
                                    : isChosen
                                      ? 'bg-rose-600 text-white border-rose-500'
                                      : 'bg-white text-slate-400 border-slate-200'
                                  : 'bg-white hover:bg-emerald-50 text-slate-800 border-slate-200 hover:border-emerald-400'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <p className={`text-[11px] font-bold leading-snug ${chosen === q.correctIndex ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {chosen === q.correctIndex ? '✅ सही उत्तर! ' : '❌ गलत! '}
                          {q.explanationNp}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 4B: KOREAN NUMBERS & RULES (SINO-KOREAN vs NATIVE KOREAN)
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'NUMBERS' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black text-emerald-700">
                코리안 숫자 — Korean Numbers (Sino vs Native)
              </div>
              <div className="md:hidden">{hideSectionNav && renderHideMeaningsButton()}</div>
            </div>
            <div className="md:hidden">
              <select
                aria-label="Korean Numbers Sub-Section"
                value={numbersSubTab}
                onChange={(e) => setNumbersSubTab(e.target.value as 'CHART' | 'RULES' | 'COUNTERS')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
              >
                <option value="CHART">🔢 Numbers Chart ({KOREAN_NUMBERS_LIST.length})</option>
                <option value="RULES">📖 Number Rules (नियमहरू)</option>
                <option value="COUNTERS">🏷️ Counters &amp; Units ({KOREAN_COUNTERS_LIST.length})</option>
              </select>
            </div>
            <div className="hidden md:flex flex-wrap items-center gap-1.5">
              {([
                { id: 'CHART', label: `🔢 Numbers Chart (${KOREAN_NUMBERS_LIST.length})` },
                { id: 'RULES', label: '📖 Number Rules (नियमहरू)' },
                { id: 'COUNTERS', label: `🏷️ Counters & Units (${KOREAN_COUNTERS_LIST.length})` },
              ] as const).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setNumbersSubTab(sub.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    numbersSubTab === sub.id
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
              {hideSectionNav && renderHideMeaningsButton()}
            </div>
          </div>

          {numbersSubTab === 'RULES' && (
            <div className="space-y-5">
              {KOREAN_NUMBER_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4"
                >
                  {/* Section Title */}
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-2.5">
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-slate-900">{rule.titleNp}</h3>
                      <p className="text-xs text-slate-600 mt-1">{rule.summaryNp}</p>
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                      {rule.badge}
                    </span>
                  </div>

                  {/* Step 1: Rules in Numbered Points (नियमहरू) */}
                  <div className="space-y-2">
                    <div className="text-xs font-black uppercase tracking-wider text-emerald-800">
                      क) नियमहरू (बुँदामा):
                    </div>
                    <ol className="space-y-1.5 pl-1">
                      {rule.rulePointsNp.map((pt, idx) => {
                        const isIndented = pt.startsWith('  •');
                        return (
                          <li
                            key={idx}
                            className={`text-xs sm:text-[13px] text-slate-800 leading-relaxed flex items-start gap-2 ${
                              isIndented ? 'pl-6 font-bold text-slate-700' : ''
                            }`}
                          >
                            {!isIndented && (
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                            )}
                            <span>{pt.trim()}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Step 2: Exceptions & Special Note (अपवाद / नोट) */}
                  <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 space-y-1.5">
                    <div className="text-xs font-black text-amber-950 flex items-center gap-1.5">
                      <span>📌 विशेष अपवाद / नोट (Exceptions):</span>
                    </div>
                    <ul className="space-y-1">
                      {rule.exceptionsNp.map((exc, idx) => {
                        const isSub = exc.startsWith('  •');
                        return (
                          <li
                            key={idx}
                            className={`text-xs text-amber-950 leading-relaxed flex items-start gap-1.5 ${
                              isSub ? 'pl-5 font-bold' : 'font-medium'
                            }`}
                          >
                            {!isSub && <span className="text-amber-700 font-black mt-0.5">•</span>}
                            <span>{exc.trim()}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Step 3: Clear Examples (उदाहरणहरू) */}
                  <div className="space-y-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-600">
                      ख) उदाहरणहरू (सुन्न स्पिकर थिच्नुहोस्):
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {rule.examples.map((ex, idx) => {
                        const exId = `num_rule_${rule.id}_${idx}`;
                        const hidden = hideMeanings && !revealedIds.has(exId);
                        return (
                          <div
                            key={exId}
                            className="bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 hover:border-emerald-300 transition-all"
                          >
                            <div className="text-sm sm:text-base font-black font-kr text-slate-900">{ex.korean}</div>

                            <div className="flex items-center gap-2 shrink-0 max-w-[60%]">
                              {hidden ? (
                                <button
                                  type="button"
                                  onClick={() => toggleReveal(exId)}
                                  className="text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" /> अर्थ हेर्नुहोस्
                                </button>
                              ) : (
                                <div className="text-right min-w-0">
                                  <div className="text-xs font-extrabold text-slate-900 truncate">{ex.meaningNp}</div>
                                  <div className="text-[11px] font-bold text-emerald-700 truncate">({ex.readingNp})</div>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => playKoreanAudio(ex.korean)}
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-all cursor-pointer shrink-0"
                                title={`Listen: ${ex.korean}`}
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {numbersSubTab === 'CHART' && (
            <div className="space-y-3">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 font-bold">
                Tip: In Native Korean, 1, 2, 3, 4, and 20 shorten before counters (하나→한, 둘→두, 셋→세, 넷→네, 스물→스무). 100 and above use Sino-Korean only.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Column 1: Sino-Korean Numbers */}
                <div className="bg-sky-50/40 border border-sky-200 rounded-2xl p-3.5 sm:p-4 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-sky-200 pb-2">
                    <div>
                      <h3 className="text-sm font-black text-sky-900">🔵 Sino-Korean (한자어 수)</h3>
                      <p className="text-[11px] font-bold text-sky-700">Money (원), Minutes, Dates, Phone, Floor &amp; 100+</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {KOREAN_NUMBERS_LIST.map((item) => {
                      const sinoId = `num_sino_${item.num}`;
                      const hidden = hideMeanings && !revealedIds.has(sinoId);
                      return (
                        <div
                          key={sinoId}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2.5 hover:border-sky-300 transition-all"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="min-w-[54px] text-center bg-sky-50 border border-sky-200 rounded-lg py-1 px-1.5 text-xs font-black text-sky-900 shrink-0">
                              {item.num}
                            </span>
                            <span className="text-base font-black font-kr text-slate-900 truncate">
                              {item.sino}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 max-w-[52%]">
                            {hidden ? (
                              <button
                                type="button"
                                onClick={() => toggleReveal(sinoId)}
                                className="text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                              >
                                <Eye className="w-3 h-3" /> Tap meaning
                              </button>
                            ) : (
                              <div className="text-right min-w-0">
                                <div className="text-xs font-extrabold text-slate-800 truncate">{item.sinoNp}</div>
                                <div className="text-[10px] font-bold text-sky-700 truncate">[{item.sinoRom}]</div>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => playKoreanAudio(item.sino)}
                              className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 transition-all cursor-pointer shrink-0"
                              title={`Listen Sino-Korean: ${item.sino}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Column 2: Native Korean Numbers */}
                <div className="bg-emerald-50/40 border border-emerald-200 rounded-2xl p-3.5 sm:p-4 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                    <div>
                      <h3 className="text-sm font-black text-emerald-900">🟢 Native Korean (고유어 수)</h3>
                      <p className="text-[11px] font-bold text-emerald-700">Items (개), People (명), Age (살), Hours (시) — 1 to 99</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {KOREAN_NUMBERS_LIST.filter((item) => item.native && item.native !== '—').map((item) => {
                      const natId = `num_nat_${item.num}`;
                      const hidden = hideMeanings && !revealedIds.has(natId);
                      return (
                        <div
                          key={natId}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2.5 hover:border-emerald-300 transition-all"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="min-w-[44px] text-center bg-emerald-50 border border-emerald-200 rounded-lg py-1 px-1.5 text-xs font-black text-emerald-900 shrink-0">
                              {item.num}
                            </span>
                            <div className="min-w-0">
                              <span className="text-base font-black font-kr text-slate-900">{item.native}</span>
                              {item.nativeShort && (
                                <span className="ml-1.5 text-xs font-black text-rose-600 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded-md">
                                  → {item.nativeShort}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 max-w-[52%]">
                            {hidden ? (
                              <button
                                type="button"
                                onClick={() => toggleReveal(natId)}
                                className="text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                              >
                                <Eye className="w-3 h-3" /> Tap meaning
                              </button>
                            ) : (
                              <div className="text-right min-w-0">
                                <div className="text-xs font-extrabold text-slate-800 truncate">{item.nativeNp}</div>
                                <div className="text-[10px] font-bold text-emerald-700 truncate">[{item.nativeRom}]</div>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => playKoreanAudio(item.native!)}
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-all cursor-pointer shrink-0"
                              title={`Listen Native Korean: ${item.native}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    <div className="bg-white/80 border border-dashed border-emerald-300 rounded-xl p-3 text-xs text-slate-600 font-bold">
                      🇳🇵 नोट: नेटिभ कोरियन संख्या १ देखि ९९ सम्म मात्र हुन्छ। ० र १०० वा सोभन्दा माथिका संख्यामा देब्रेपट्टिको सिनो-कोरियन (백, 천, 만) प्रयोग हुन्छ।
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {numbersSubTab === 'COUNTERS' && (
            <div className="space-y-3">
              {/* Mobile Compact Counter System Dropdown */}
              <div className="md:hidden">
                <select
                  aria-label="Counter System Filter"
                  value={counterSystemFilter}
                  onChange={(e) => setCounterSystemFilter(e.target.value as 'ALL' | 'NATIVE' | 'SINO')}
                  className="w-full h-9 px-3 rounded-lg text-xs font-extrabold border border-emerald-200 bg-white text-slate-800 outline-none focus:border-emerald-500"
                >
                  <option value="ALL">All Counters ({KOREAN_COUNTERS_LIST.length})</option>
                  <option value="NATIVE">🟢 Native Korean Counters</option>
                  <option value="SINO">🔵 Sino-Korean Counters</option>
                </select>
              </div>

              {/* Desktop Counter System Pills */}
              <div className="hidden md:flex flex-wrap items-center gap-1.5">
                {(['ALL', 'NATIVE', 'SINO'] as const).map((sys) => (
                  <button
                    key={sys}
                    type="button"
                    onClick={() => setCounterSystemFilter(sys)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                      counterSystemFilter === sys
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {sys === 'ALL'
                      ? `All Counters (${KOREAN_COUNTERS_LIST.length})`
                      : sys === 'NATIVE'
                      ? '🟢 Native Korean Counters'
                      : '🔵 Sino-Korean Counters'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {KOREAN_COUNTERS_LIST.filter(
                  (c) => counterSystemFilter === 'ALL' || c.system === counterSystemFilter
                ).map((c) => {
                  const cntId = `num_${c.id}`;
                  const hidden = hideMeanings && !revealedIds.has(cntId);
                  return (
                    <div
                      key={c.id}
                      className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3 hover:border-emerald-300 transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="min-w-[52px] text-center bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 shrink-0">
                          <div className="text-base font-black text-slate-900">{c.counter}</div>
                          <span
                            className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full ${
                              c.system === 'NATIVE'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-sky-100 text-sky-800'
                            }`}
                          >
                            {c.system}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-black text-slate-900">{c.exampleKo}</div>
                          <div className="text-[11px] font-bold text-slate-500">[{c.exampleRom}]</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 max-w-[50%]">
                        {hidden ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(cntId)}
                            className="text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" /> Tap meaning
                          </button>
                        ) : (
                          <div className="text-right min-w-0">
                            <div className="text-xs font-extrabold text-slate-800 truncate">{c.meaningEn}</div>
                            <div className="text-[11px] font-bold text-emerald-700 truncate">
                              {c.meaningNp} · {c.exampleNp}
                            </div>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => playKoreanAudio(c.exampleKo)}
                          className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-all cursor-pointer shrink-0"
                          title={`Listen: ${c.exampleKo}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          TAB 7: BASICS STUDY GUIDE (ONLY BASICS PHASES)
      ══════════════════════════════════════════════════════════ */}
      {currentTab === 'STUDY_PLAN' && (
        <div className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="text-xs font-black text-emerald-700 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Basics Study Guide (आधारभूत अध्ययन योजना)</span>
            </div>
            {hideSectionNav && renderHideMeaningsButton()}
          </div>

          {/* Step-by-Step Quick Roadmap + Daily Study Routine */}
          <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-black text-emerald-950">
                क्रमबद्ध अध्ययन मार्ग (Step 1 → Step 9 Recommended Order)
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-white border border-emerald-200 px-2 py-0.5 rounded-full">
                30 Min/Day · 30 Days to TOPIK I / EPS Ready
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {([
                { num: 1, label: 'ㄱ Consonants (19)', key: 'BASICS:CONSONANTS', sec: 'CONSONANTS' as BasicsExplorerTab },
                { num: 2, label: 'ㅏ Vowels (21)', key: 'BASICS:VOWELS', sec: 'VOWELS' as BasicsExplorerTab },
                { num: 3, label: '🔤 Syllables', key: 'BASICS:SYLLABLE_CHART', sec: 'SYLLABLE_CHART' as BasicsExplorerTab },
                { num: 4, label: '📜 Pronunciation', key: 'BASICS:PRONUNCIATION', sec: 'PRONUNCIATION' as BasicsExplorerTab },
                { num: 5, label: '🔢 Numbers', key: 'BASICS:NUMBERS', sec: 'NUMBERS' as BasicsExplorerTab },
                { num: 6, label: '📘 Grammar (100)', key: 'GRAMMAR_100' },
                { num: 7, label: '📚 Basic Vocab 500', key: 'COMMON_300' },
                { num: 8, label: '🗓️ Study Guide', key: 'BASICS:STUDY_PLAN', sec: 'STUDY_PLAN' as BasicsExplorerTab },
                { num: 9, label: '🎯 Placement Test', key: 'BASICS_TEST' },
              ]).map((step) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => {
                    if (onOpenBasicsNav) {
                      onOpenBasicsNav(step.key);
                    } else if (step.sec) {
                      selectTab(step.sec);
                    }
                  }}
                  className={`px-2 py-1 rounded-lg text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                    step.num === 8
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-100 hover:text-emerald-950'
                  }`}
                >
                  <span className="font-black">{step.num}.</span>
                  <span>{step.label}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px]">
              <div className="bg-white/90 rounded-lg p-2 border border-emerald-100">
                <span className="font-black text-emerald-800">१) सुन्ने र बोल्ने (10 min):</span> स्पीकर आइकन थिचेर सँगसँगै उच्चारण गर्नुहोस्।
              </div>
              <div className="bg-white/90 rounded-lg p-2 border border-emerald-100">
                <span className="font-black text-emerald-800">२) अर्थ लुकाउने (10 min):</span> "Hide meanings" अन गरेर नेपाली र कोरियन आफैं सम्झने अभ्यास गर्नुहोस्।
              </div>
              <div className="bg-white/90 rounded-lg p-2 border border-emerald-100">
                <span className="font-black text-emerald-800">३) टेस्ट पास (10 min):</span> Placement Test मा ८०%+ ल्याएपछि मात्र TOPIK I / EPS सुरु गर्नुहोस्।
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BASICS_TOPIK1_STUDY_PLAN.filter((p) => p.levelBadge === 'BASICS').map((p) => (
              <div key={p.phase} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                    {p.duration}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-black">
                    {p.levelBadge}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-black text-slate-900">{p.title}</h3>
                  <div className="text-xs font-bold text-emerald-700">{p.titleNp}</div>
                </div>

                <div className="text-xs text-slate-700 space-y-1 bg-white p-2.5 rounded-xl border border-slate-200/80">
                  <div className="font-bold text-slate-900">🇳🇵 {p.goalNp}</div>
                  <div className="text-[11px] text-slate-500">{p.goalEn}</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 space-y-1">
                    <div className="font-black text-emerald-800 uppercase text-[10px]">Vocab Focus</div>
                    <ul className="space-y-0.5 text-slate-700 list-disc list-inside">
                      {p.vocabFocus.map((v, i) => (
                        <li key={i}>{v}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 space-y-1">
                    <div className="font-black text-blue-800 uppercase text-[10px]">Grammar Focus</div>
                    <ul className="space-y-0.5 text-slate-700 list-disc list-inside">
                      {p.grammarFocus.map((g, i) => (
                        <li key={i}>{g}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Example Sentence with Speaker on Right */}
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-black font-kr text-slate-900">{p.sampleSentence.korean}</div>
                    {(!hideMeanings || revealedIds.has(`plan-${p.phase}`)) ? (
                      <div className="text-[11px] font-bold text-amber-900">🇳🇵 {p.sampleSentence.nepali}</div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleReveal(`plan-${p.phase}`)}
                        className="text-[10px] font-bold text-slate-600 underline cursor-pointer"
                      >
                        Reveal Nepali meaning
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => playKoreanAudio(p.sampleSentence.korean)}
                    className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 cursor-pointer shrink-0"
                    title="Listen sample"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
