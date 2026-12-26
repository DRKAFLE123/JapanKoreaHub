'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Volume2, Sparkles, BookOpen, Layers, CheckCircle2, ChevronRight, FileText, Globe, Book, Eye, EyeOff } from 'lucide-react';
import { KOREAN_GRAMMAR_PART1, KOREAN_GRAMMAR_PART2, TOPIK1_L1_GRAMMAR, TOPIK1_L2_GRAMMAR, TOPIK2_L56_GRAMMAR, KoreanGrammarPoint } from '@/lib/korean-grammar-data';
import { EPS_60_LESSONS_GRAMMAR, EPSLessonGrammar } from '@/lib/korean-eps-syllabus-grammar';
import { speakText } from '@/lib/tts-player';

interface KoreanGrammarExplorerProps {
  level?: string;
}

export const KoreanGrammarExplorer: React.FC<KoreanGrammarExplorerProps> = ({ level }) => {
  const isEPS = level === 'EPS' || level?.startsWith('EPS_');
  const isBasics = level === 'BASICS';
  const isTopik1 = level === 'TOPIK1_L1' || level === 'TOPIK2';
  const isTopik2 = level === 'TOPIK3' || level === 'TOPIK4' || level === 'TOPIK2_L5' || level === 'TOPIK2_L6';

  const resolveInitialPart = (): 'EPS_ALL' | 'EPS_L1_15' | 'EPS_L16_30' | 'EPS_L31_45' | 'EPS_L46_60' | 'TOPIK1_L1' | 'TOPIK1_L2' | 'TOPIK2_INTER' | 'TOPIK2_L56' | 'PART1' | 'PART2' => {
    if (isEPS) return 'EPS_ALL';
    if (level === 'TOPIK1_L1') return 'TOPIK1_L1';
    if (level === 'TOPIK2') return 'TOPIK1_L2';
    if (level === 'TOPIK3' || level === 'TOPIK4') return 'TOPIK2_INTER';
    if (level === 'TOPIK2_L5' || level === 'TOPIK2_L6') return 'TOPIK2_L56';
    return 'PART1';
  };

  const [activePart, setActivePart] = useState<'EPS_ALL' | 'EPS_L1_15' | 'EPS_L16_30' | 'EPS_L31_45' | 'EPS_L46_60' | 'TOPIK1_L1' | 'TOPIK1_L2' | 'TOPIK2_INTER' | 'TOPIK2_L56' | 'PART1' | 'PART2'>(resolveInitialPart);
  const [basicsAttachFilter, setBasicsAttachFilter] = useState<'ALL' | 'NOUN' | 'VST' | 'ADJ'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hideMeanings, setHideMeanings] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    if (isEPS) {
      setActivePart('EPS_ALL');
    } else if (level === 'TOPIK1_L1') {
      setActivePart('TOPIK1_L1');
    } else if (level === 'TOPIK2') {
      setActivePart('TOPIK1_L2');
    } else if (level === 'TOPIK3' || level === 'TOPIK4') {
      setActivePart('TOPIK2_INTER');
    } else if (level === 'TOPIK2_L5' || level === 'TOPIK2_L6') {
      setActivePart('TOPIK2_L56');
    } else {
      setActivePart('PART1');
    }
  }, [level, isEPS]);

  const currentDataset: KoreanGrammarPoint[] = useMemo(() => {
    if (isBasics) {
      return KOREAN_GRAMMAR_PART1;
    }
    if (activePart === 'TOPIK1_L1') {
      return TOPIK1_L1_GRAMMAR.length > 0 ? TOPIK1_L1_GRAMMAR : KOREAN_GRAMMAR_PART1.filter((rule) => rule.id <= 30);
    }
    if (activePart === 'TOPIK1_L2') {
      return TOPIK1_L2_GRAMMAR.length > 0 ? TOPIK1_L2_GRAMMAR : KOREAN_GRAMMAR_PART1.filter((rule) => rule.id >= 31 && rule.id <= 70);
    }
    if (activePart === 'TOPIK2_INTER') {
      return [
        ...KOREAN_GRAMMAR_PART1.filter((rule) => rule.id >= 71).map((rule) => ({
          ...rule,
          level: 'TOPIK II • 3/4급 Intermediate',
        })),
        ...KOREAN_GRAMMAR_PART2.filter((rule) => rule.id <= 125),
      ];
    }
    if (activePart === 'TOPIK2_L56') {
      return TOPIK2_L56_GRAMMAR.length > 0 ? TOPIK2_L56_GRAMMAR : KOREAN_GRAMMAR_PART2.filter((rule) => rule.id >= 126);
    }
    if (activePart === 'PART2') {
      return KOREAN_GRAMMAR_PART2;
    }
    return KOREAN_GRAMMAR_PART1;
  }, [activePart, isBasics]);

  const filteredEPSLessons = useMemo(() => {
    if (!isEPS) return [];
    return EPS_60_LESSONS_GRAMMAR.filter((item) => {
      let matchesPart = true;
      if (activePart === 'EPS_L1_15') matchesPart = item.lesson <= 15;
      else if (activePart === 'EPS_L16_30') matchesPart = item.lesson >= 16 && item.lesson <= 30;
      else if (activePart === 'EPS_L31_45') matchesPart = item.lesson >= 31 && item.lesson <= 45;
      else if (activePart === 'EPS_L46_60') matchesPart = item.lesson >= 46 && item.lesson <= 60;

      if (!searchQuery) return matchesPart;
      const q = searchQuery.toLowerCase();
      return (
        item.lesson.toString().includes(q) ||
        item.titleKorean.toLowerCase().includes(q) ||
        item.titleEnglish.toLowerCase().includes(q) ||
        item.titleNepali.includes(searchQuery) ||
        item.vocabularyTopic.toLowerCase().includes(q) ||
        (item.grammarPoint1 &&
          (item.grammarPoint1.title.toLowerCase().includes(q) ||
            item.grammarPoint1.pattern.toLowerCase().includes(q) ||
            item.grammarPoint1.explanationNepali.includes(searchQuery))) ||
        (item.grammarPoint2 &&
          (item.grammarPoint2.title.toLowerCase().includes(q) ||
            item.grammarPoint2.pattern.toLowerCase().includes(q) ||
            item.grammarPoint2.explanationNepali.includes(searchQuery)))
      );
    });
  }, [isEPS, activePart, searchQuery]);

  const getSyllabusHeaderInfo = () => {
    if (isBasics) {
      return { title: '🌱 Korean Grammar (100) — Noun, VST & Adjective', badge: 'Grammar 100 • Basic to Core', desc: 'All 100 essential Korean grammar rules classified by Noun + Particle, Verb Stem (VST), and Adjective Stem.' };
    }
    if (isEPS || activePart.startsWith('EPS_')) {
      return { title: '🎯 Official EPS-TOPIK 60-Lesson Workplace Grammar Syllabus', badge: 'EPS-TOPIK Lessons 1–60', desc: 'Strictly 60 workplace grammar rules required for the EPS-TOPIK employment exam.' };
    }
    switch (activePart) {
      case 'TOPIK1_L1':
        return { title: '⭐ TOPIK I — Level 1 Beginner Grammar Syllabus', badge: 'TOPIK 1급 Beginner', desc: 'Core 30 grammar patterns for TOPIK I Level 1 test takers.' };
      case 'TOPIK1_L2':
        return { title: '⭐⭐ TOPIK I — Level 2 Elementary Grammar Syllabus', badge: 'TOPIK 2급 Elementary', desc: 'Elementary grammar patterns for TOPIK I Level 2 mastery.' };
      case 'TOPIK2_INTER':
        return { title: '🥉 TOPIK II — Level 3/4 Intermediate Grammar Syllabus', badge: 'TOPIK 3급/4급 Intermediate', desc: 'Intermediate grammar rules for TOPIK II Reading, Listening, and Writing.' };
      case 'TOPIK2_L56':
        return { title: '🏆 TOPIK II — Level 5/6 Advanced Grammar Syllabus', badge: 'TOPIK 5급/6급 Advanced', desc: 'Advanced academic and literary grammar patterns for TOPIK II Level 5 & 6.' };
      case 'PART2':
        return { title: '🎓 Master Grammar Part 2 (Rules 101–150)', badge: 'Advanced Handbook', desc: 'Advanced 50 Korean grammar rules for complete fluency.' };
      default:
        return { title: '📘 Master Grammar Part 1 (100 Core Rules)', badge: '100 Essential Rules', desc: '100 high-frequency Korean grammar rules with English & Nepali explanations.' };
    }
  };

  const headerInfo = getSyllabusHeaderInfo();

  const playPronunciation = (text: string) => {
    speakText(text, { lang: 'ko-KR', rate: 0.85 });
  };

  const matchesBasicRuleType = (rule: KoreanGrammarPoint, filter: 'ALL' | 'NOUN' | 'VST' | 'ADJ'): boolean => {
    if (filter === 'ALL') return true;
    const isNoun =
      (rule.id >= 1 && rule.id <= 7) ||
      rule.id === 9 ||
      rule.id === 29 ||
      (rule.id >= 30 && rule.id <= 45) ||
      rule.id === 83 ||
      rule.pattern.startsWith('N ') ||
      rule.pattern.startsWith('N(') ||
      rule.pattern.startsWith('N₁');
    if (filter === 'NOUN') return isNoun;

    const p = `${rule.pattern} ${rule.title}`.toLowerCase();
    const isAdjOnly = [69, 70, 71, 72, 87, 91].includes(rule.id);
    const isSharedVA = p.includes('v/a') || [86, 90, 92, 95].includes(rule.id);

    if (filter === 'ADJ') return isAdjOnly || isSharedVA;
    if (filter === 'VST') return !isNoun && !isAdjOnly;
    return true;
  };

  const filteredRules = currentDataset.filter((item) => {
    if (isBasics && !matchesBasicRuleType(item, basicsAttachFilter)) {
      return false;
    }
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.id.toString().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.pattern.toLowerCase().includes(q) ||
      item.explanationEnglish.toLowerCase().includes(q) ||
      item.explanationNepali.includes(searchQuery)
    );
  });

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      {/* Thin Left-Aligned Header Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 text-slate-900 space-y-2.5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black uppercase tracking-wider">
              {headerInfo.badge}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-black">
              {isEPS ? `${filteredEPSLessons.length} Lessons` : `${currentDataset.length} Rules`}
            </span>
            <h2 className="text-base sm:text-lg font-black text-slate-900 w-full sm:w-auto">
              {headerInfo.title}
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search grammar & lessons...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Mobile Syllabus / Category Dropdown (Space-saving!) */}
        <div className="md:hidden pt-1">
          {isBasics ? (
            <select
              aria-label="Basic Grammar Category"
              value={basicsAttachFilter}
              onChange={(e) => { setBasicsAttachFilter(e.target.value as any); setSearchQuery(''); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
            >
              <option value="ALL">📚 All Basic Rules (100)</option>
              <option value="NOUN">🏷️ Noun + Particle (명사 + 조사)</option>
              <option value="VST">🏃 VST — Verb Stem (동사 어간)</option>
              <option value="ADJ">✨ Adj — Adjective Stem (형용사 어간)</option>
            </select>
          ) : isEPS ? (
            <select
              aria-label="EPS Grammar Range"
              value={activePart}
              onChange={(e) => { setActivePart(e.target.value as any); setSearchQuery(''); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
            >
              <option value="EPS_ALL">🎯 All 60 EPS Lessons</option>
              <option value="EPS_L1_15">Lessons 1–15 (Greetings &amp; Basics)</option>
              <option value="EPS_L16_30">Lessons 16–30 (Daily &amp; Workplace)</option>
              <option value="EPS_L31_45">Lessons 31–45 (Tools &amp; Safety)</option>
              <option value="EPS_L46_60">Lessons 46–60 (Work Life &amp; Industry)</option>
            </select>
          ) : isTopik1 ? (
            <select
              aria-label="TOPIK I Grammar Level"
              value={activePart}
              onChange={(e) => { setActivePart(e.target.value as any); setSearchQuery(''); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
            >
              <option value="TOPIK1_L1">⭐ TOPIK I — Level 1 (1급)</option>
              <option value="TOPIK1_L2">⭐⭐ TOPIK I — Level 2 (2급)</option>
            </select>
          ) : isTopik2 ? (
            <select
              aria-label="TOPIK II Grammar Level"
              value={activePart}
              onChange={(e) => { setActivePart(e.target.value as any); setSearchQuery(''); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
            >
              <option value="TOPIK2_INTER">🥉 TOPIK II — 3/4급 Intermediate</option>
              <option value="TOPIK2_L56">🏆 TOPIK II — 5/6급 Advanced</option>
            </select>
          ) : (
            <select
              aria-label="Grammar Syllabus"
              value={activePart}
              onChange={(e) => { setActivePart(e.target.value as any); setSearchQuery(''); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-black text-slate-900 cursor-pointer"
            >
              <option value="TOPIK1_L1">⭐ TOPIK I — Level 1 (1급)</option>
              <option value="TOPIK1_L2">⭐⭐ TOPIK I — Level 2 (2급)</option>
              <option value="TOPIK2_INTER">🥉 TOPIK II — 3/4급</option>
              <option value="TOPIK2_L56">🏆 TOPIK II — 5/6급</option>
              <option value="PART1">📖 All 100 Rules</option>
            </select>
          )}
        </div>

        {/* Desktop Syllabus Switcher Pills (Left Aligned) */}
        <div className="hidden md:flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1 pb-0.5 no-scrollbar">
          {isEPS ? (
            /* EPS Lesson Range Filter Pills (Strictly EPS Only) */
            <>
              <button
                onClick={() => { setActivePart('EPS_ALL'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'EPS_ALL' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🎯 All 60 EPS Lessons</span>
              </button>
              <button
                onClick={() => { setActivePart('EPS_L1_15'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'EPS_L1_15' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>Lessons 1–15 (Greetings & Basics)</span>
              </button>
              <button
                onClick={() => { setActivePart('EPS_L16_30'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'EPS_L16_30' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>Lessons 16–30 (Daily & Workplace)</span>
              </button>
              <button
                onClick={() => { setActivePart('EPS_L31_45'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'EPS_L31_45' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>Lessons 31–45 (Tools & Safety)</span>
              </button>
              <button
                onClick={() => { setActivePart('EPS_L46_60'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'EPS_L46_60' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>Lessons 46–60 (Work Life & Industry)</span>
              </button>
            </>
          ) : isBasics ? (
            /* Basic Grammar Classification Pills (Noun / VST / Adj — NO TOPIK here!) */
            <>
              <button
                onClick={() => { setBasicsAttachFilter('ALL'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'ALL' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>📚 All Basic Rules</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('NOUN'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'NOUN' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏷️ Noun + Particle (명사 + 조사)</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('VST'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'VST' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏃 VST — Verb Stem (동사 어간)</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('ADJ'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'ADJ' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>✨ Adj — Adjective Stem (형용사 어간)</span>
              </button>
            </>
          ) : isTopik1 ? (
            /* Strictly TOPIK I Only (No TOPIK II or All 100 Rules) */
            <>
              <button
                onClick={() => { setActivePart('TOPIK1_L1'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK1_L1' ? 'bg-violet-600 text-white border-violet-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>⭐ TOPIK I — Level 1 (1급)</span>
              </button>
              <button
                onClick={() => { setActivePart('TOPIK1_L2'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK1_L2' ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>⭐⭐ TOPIK I — Level 2 (2급)</span>
              </button>
            </>
          ) : isTopik2 ? (
            /* Strictly TOPIK II Only (No TOPIK I or All 100 Rules) */
            <>
              <button
                onClick={() => { setActivePart('TOPIK2_INTER'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK2_INTER' ? 'bg-cyan-600 text-white border-cyan-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🥉 TOPIK II — 3/4급 Intermediate</span>
              </button>
              <button
                onClick={() => { setActivePart('TOPIK2_L56'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK2_L56' ? 'bg-amber-600 text-white border-amber-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏆 TOPIK II — 5/6급 Advanced</span>
              </button>
            </>
          ) : (
            /* Standalone Fallback Switcher */
            <>
              <button
                onClick={() => { setActivePart('TOPIK1_L1'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK1_L1' ? 'bg-violet-600 text-white border-violet-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>⭐ TOPIK I — Level 1 (1급)</span>
              </button>

              <button
                onClick={() => { setActivePart('TOPIK1_L2'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK1_L2' ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>⭐⭐ TOPIK I — Level 2 (2급)</span>
              </button>

              <button
                onClick={() => { setActivePart('TOPIK2_INTER'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK2_INTER' ? 'bg-cyan-600 text-white border-cyan-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🥉 TOPIK II — 3/4급</span>
              </button>

              <button
                onClick={() => { setActivePart('TOPIK2_L56'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'TOPIK2_L56' ? 'bg-amber-600 text-white border-amber-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏆 TOPIK II — 5/6급</span>
              </button>

              <button
                onClick={() => { setActivePart('PART1'); setSearchQuery(''); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  activePart === 'PART1' ? 'bg-teal-600 text-white border-teal-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>📖 All 100 Rules</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Rules Count Header + Hide Meanings Toggle */}
      <div className="flex items-center justify-between px-2 gap-2 flex-wrap">
        <span className="text-xs font-bold text-slate-600">
          Showing {isEPS ? filteredEPSLessons.length : filteredRules.length} {isEPS ? 'Official EPS Chapters' : 'Syllabus Grammar Rules'}
        </span>
        <div className="flex items-center gap-2">
          {!isEPS && (
            <button
              type="button"
              onClick={() => {
                setHideMeanings((prev) => !prev);
                setRevealedIds(new Set());
              }}
              className={`text-xs font-extrabold flex items-center gap-1.5 cursor-pointer px-2.5 py-1 rounded-xl border transition-all ${
                hideMeanings
                  ? 'bg-amber-100 text-amber-950 border-amber-300 shadow-2xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              {hideMeanings ? <EyeOff className="w-3.5 h-3.5 text-amber-800" /> : <Eye className="w-3.5 h-3.5 text-slate-600" />}
              <span>{hideMeanings ? 'Meanings Hidden' : 'Hide Meanings'}</span>
            </button>
          )}
          <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            {headerInfo.badge}
          </span>
        </div>
      </div>

      {/* Rules List (Compact Book Page 2-Column Grid Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
        {isEPS ? (
          /* Render EPS Official 60-Lesson Cards */
          filteredEPSLessons.map((item) => (
            <div
              key={item.lesson}
              className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3 font-sans hover:border-emerald-500/60 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                {/* Header / Title & Vocabulary Topic */}
                <div className="space-y-1.5 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-black uppercase tracking-wider">
                      Lesson {item.lesson} • Book {item.book}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">HRD Korea EPS</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                    과 {item.lesson}: {item.titleKorean}
                  </h3>
                  <div className="text-xs font-bold text-emerald-800">
                    🇬🇧 {item.titleEnglish} • 🇳🇵 {item.titleNepali}
                  </div>
                  <div className="inline-block px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-sans font-extrabold text-teal-950">
                    📚 Vocab Topic: {item.vocabularyTopic}
                  </div>
                </div>

                {/* Preparatory Note for Lessons 1–5 vs Formal Grammar Points for Lessons 6–60 */}
                {item.isPreparatory ? (
                  <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs space-y-2">
                    <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                      <span>Preparatory Orientation (예비편)</span>
                    </div>
                    <p className="text-slate-800 text-[11px] font-medium leading-relaxed">
                      {item.preparatoryNote}
                    </p>
                    <div className="text-[10px] font-black text-emerald-900 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-lg inline-block">
                      🎯 Formal HRD Grammar starts from Lesson 6 (입니다 / 입니까?)
                    </div>
                  </div>
                ) : isBasics ? (
            /* Basic Grammar Classification Pills (Noun / VST / Adj — NO TOPIK here!) */
            <>
              <button
                onClick={() => { setBasicsAttachFilter('ALL'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'ALL' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>📚 All Basic Rules</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('NOUN'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'NOUN' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏷️ Noun + Particle (명사 + 조사)</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('VST'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'VST' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>🏃 VST — Verb Stem (동사 어간)</span>
              </button>
              <button
                onClick={() => { setBasicsAttachFilter('ADJ'); setSearchQuery(''); }}
                className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer shrink-0 border ${
                  basicsAttachFilter === 'ADJ' ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs' : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                }`}
              >
                <span>✨ Adj — Adjective Stem (형용사 어간)</span>
              </button>
            </>
          ) : (
                  <>
                    {/* Grammar Point 1 */}
                    {item.grammarPoint1 && (
                      <div className="p-3 rounded-xl bg-amber-50/40 border border-amber-200/80 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-black text-amber-900 text-xs">
                            1. {item.grammarPoint1.title}
                          </span>
                          <span className="px-2 py-0.5 bg-amber-200/80 text-amber-950 rounded-md font-mono text-[10px] font-black">
                            {item.grammarPoint1.pattern}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                          <div className="text-slate-800 font-medium">🇬🇧 {item.grammarPoint1.explanationEnglish}</div>
                          <div className="text-amber-900 font-bold">🇳🇵 {item.grammarPoint1.explanationNepali}</div>
                        </div>

                        {item.grammarPoint1.example && (
                          <div className="p-2 rounded-lg bg-white border border-slate-200/80 flex items-start justify-between gap-2 text-[11px]">
                            <div>
                              <div className="font-black text-slate-900 font-kr">{item.grammarPoint1.example.korean}</div>
                              <div className="text-[10px] font-bold text-emerald-700 italic">{item.grammarPoint1.example.romanization}</div>
                              <div className="text-[10px] text-slate-700">🇬🇧 {item.grammarPoint1.example.english} • 🇳🇵 {item.grammarPoint1.example.nepali}</div>
                            </div>
                            <button
                              onClick={() => playPronunciation(item.grammarPoint1!.example!.korean)}
                              className="p-1 rounded-md bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 cursor-pointer shrink-0 transition-all"
                              title="Listen audio"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Grammar Point 2 (If present) */}
                    {item.grammarPoint2 && (
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-black text-slate-900 text-xs">
                            2. {item.grammarPoint2.title}
                          </span>
                          <span className="px-2 py-0.5 bg-slate-200 text-slate-900 rounded-md font-mono text-[10px] font-black">
                            {item.grammarPoint2.pattern}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                          <div className="text-slate-800 font-medium">🇬🇧 {item.grammarPoint2.explanationEnglish}</div>
                          <div className="text-amber-900 font-bold">🇳🇵 {item.grammarPoint2.explanationNepali}</div>
                        </div>

                        {item.grammarPoint2.example && (
                          <div className="p-2 rounded-lg bg-white border border-slate-200/80 flex items-start justify-between gap-2 text-[11px]">
                            <div>
                              <div className="font-black text-slate-900 font-kr">{item.grammarPoint2.example.korean}</div>
                              <div className="text-[10px] font-bold text-emerald-700 italic">{item.grammarPoint2.example.romanization}</div>
                              <div className="text-[10px] text-slate-700">🇬🇧 {item.grammarPoint2.example.english} • 🇳🇵 {item.grammarPoint2.example.nepali}</div>
                            </div>
                            <button
                              onClick={() => playPronunciation(item.grammarPoint2!.example!.korean)}
                              className="p-1 rounded-md bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 cursor-pointer shrink-0 transition-all"
                              title="Listen audio"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          /* Render General / TOPIK Grammar Cards */
          filteredRules.map((rule) => (
            <div
              key={rule.id}
              className="bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3 font-sans hover:border-emerald-500/60 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                {/* Header / Title & Pattern */}
                <div className="space-y-1.5 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-black uppercase tracking-wider">
                      Rule #{rule.id} • {rule.level}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Book Page Format</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                    {rule.title}
                  </h3>
                  {rule.pattern && (
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-amber-100/90 border border-amber-300/80 text-[11px] font-mono font-bold text-amber-950">
                      Pattern: {rule.pattern}
                    </div>
                  )}
                </div>

                {/* Dual Explanations: English & Nepali (Hideable) */}
                {hideMeanings && !revealedIds.has(`rule-${rule.id}`) ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(`rule-${rule.id}`)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show Explanation</span>
                  </button>
                ) : (
                  <div className="space-y-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                        <span className="text-[9px] font-black uppercase tracking-wide text-cyan-800 block">🇬🇧 English</span>
                        <p className="text-slate-800 font-medium leading-relaxed font-sans text-[11px]">{rule.explanationEnglish}</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-0.5">
                        <span className="text-[9px] font-black uppercase tracking-wide text-amber-900 block">🇳🇵 नेपाली</span>
                        <p className="text-amber-900 font-bold leading-relaxed text-[11px]">{rule.explanationNepali}</p>
                      </div>
                    </div>
                    {hideMeanings && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(`rule-${rule.id}`)}
                        className="text-[10px] text-slate-400 hover:underline cursor-pointer"
                      >
                        (hide explanation)
                      </button>
                    )}
                  </div>
                )}

                {/* Example Sentences */}
                {rule.examples && rule.examples.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block">
                      Examples (उदाहरणहरू):
                    </span>
                    <div className="space-y-1.5">
                      {rule.examples.map((ex, eIdx) => {
                        const exId = `rule-${rule.id}-ex-${eIdx}`;
                        const exHidden = hideMeanings && !revealedIds.has(exId);
                        return (
                          <div key={eIdx} className="p-2.5 rounded-xl bg-amber-50/30 border border-slate-200/80 space-y-1.5 text-xs">
                            <div>
                              <div className="text-sm font-black text-slate-900 font-kr leading-snug">
                                {ex.target}
                              </div>
                              {ex.romanization && (
                                <div className="text-[10px] font-bold text-emerald-700 italic">
                                  {ex.romanization}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/60">
                              {exHidden ? (
                                <button
                                  type="button"
                                  onClick={() => toggleReveal(exId)}
                                  className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>Meaning</span>
                                </button>
                              ) : (
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-[11px] min-w-0 flex-1">
                                  <span className="text-slate-800 font-medium">🇬🇧 {ex.english}</span>
                                  <span className="text-amber-900 font-bold">🇳🇵 {ex.nepali}</span>
                                  {hideMeanings && (
                                    <button
                                      type="button"
                                      onClick={() => toggleReveal(exId)}
                                      className="text-[10px] text-slate-400 hover:underline cursor-pointer"
                                    >
                                      (hide)
                                    </button>
                                  )}
                                </div>
                              )}
                              <button
                                onClick={() => playPronunciation(ex.target)}
                                className="p-1.5 rounded-lg bg-white hover:bg-emerald-600 text-slate-600 hover:text-white transition-all border border-slate-200 cursor-pointer flex-shrink-0 shadow-xs"
                                title="Listen audio"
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
            </div>
          ))
        )}
      </div>
    </div>
  );
};
