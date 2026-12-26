'use client';

import React, { useState, useMemo } from 'react';
import {
  KOREAN_500_COMMON_WORDS,
  classifyCommonWord,
  type CommonPOSFilter,
  type CommonNounSubType,
  type CommonParticleType,
} from '@/lib/korean-300-words';
import { Search, Volume2, BookOpen, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { speakText } from '@/lib/tts-player';

const POS_TABS: { id: CommonPOSFilter; label: string }[] = [
  { id: 'ALL', label: 'All Words (500)' },
  { id: 'NOUN', label: 'Nouns (명사)' },
  { id: 'PRONOUN', label: 'Pronouns (대명사)' },
  { id: 'ADVERB', label: 'Adverbs (부사)' },
  { id: 'VERB', label: 'Verbs (동사)' },
  { id: 'ADJECTIVE', label: 'Adjectives (형용사)' },
  { id: 'EXPRESSION', label: 'Greetings (인사)' },
];

const NOUN_SUBTYPE_OPTIONS: { id: CommonNounSubType; label: string }[] = [
  { id: 'ALL', label: 'All Noun Types (नाम)' },
  { id: 'PLACES', label: 'Places (장소 · स्थान)' },
  { id: 'FRUITS_VEG', label: 'Fruits & Veg (과일·채소)' },
  { id: 'FOOD_DRINK', label: 'Food & Drinks (음식·पेय)' },
  { id: 'OBJECTS', label: 'Objects & Tools (물건)' },
  { id: 'PEOPLE', label: 'People & Family (사람)' },
  { id: 'TIME_NUMBERS', label: 'Time & Numbers (시간·숫자)' },
  { id: 'TRANSPORT_DIR', label: 'Transport & Dir (교통·방향)' },
  { id: 'HEALTH_BODY', label: 'Body & Health (신체·건강)' },
  { id: 'NATURE_WEATHER', label: 'Nature & Animals (자연·동물)' },
  { id: 'WORKPLACE', label: 'Workplace & Safety (직장)' },
];

const PARTICLE_OPTIONS: { id: CommonParticleType; label: string }[] = [
  { id: 'ALL', label: 'All Particles (सबै कण)' },
  { id: 'EUN_NEUN_I_GA', label: '은/는 · 이/가 (Topic / Subject)' },
  { id: 'EUL_REUL', label: '을/를 (Object)' },
  { id: 'E_TIME_PLACE', label: '에 (Time / Destination)' },
  { id: 'ESEO_ACTION_PLACE', label: '에 / 에서 (Places)' },
  { id: 'EURO_MEANS_DIR', label: '(으)로 (Means / Direction)' },
  { id: 'HAGO_WITH', label: '하고 · 와/과 (With / And)' },
];

export const Korean300CommonWordsExplorer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [posFilter, setPosFilter] = useState<CommonPOSFilter>('ALL');
  const [nounSubType, setNounSubType] = useState<CommonNounSubType>('ALL');
  const [particleFilter, setParticleFilter] = useState<CommonParticleType>('ALL');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());
  const [playingId, setPlayingId] = useState<number | null>(null);

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const playPronunciation = (text: string, id: number) => {
    const cleanText = text.split('/')[0].split('(')[0].trim();
    setPlayingId(id);
    speakText(cleanText, {
      lang: 'ko-KR',
      rate: 0.85,
      onEnd: () => setPlayingId(null),
      onError: () => setPlayingId(null),
    });
  };

  const enrichedWords = useMemo(() => {
    return KOREAN_500_COMMON_WORDS.map((item) => ({
      item,
      meta: classifyCommonWord(item),
    }));
  }, []);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedWords.filter(({ item, meta }) => {
      if (posFilter !== 'ALL' && meta.pos !== posFilter) return false;
      if (posFilter === 'NOUN' && nounSubType !== 'ALL' && meta.nounType !== nounSubType) return false;
      if (particleFilter !== 'ALL' && meta.particle !== particleFilter) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.romanization.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.meaningNepali.toLowerCase().includes(q)
      );
    });
  }, [enrichedWords, posFilter, nounSubType, particleFilter, searchQuery]);

  const hasActiveFilters =
    posFilter !== 'ALL' || nounSubType !== 'ALL' || particleFilter !== 'ALL' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setPosFilter('ALL');
    setNounSubType('ALL');
    setParticleFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="space-y-2.5 font-sans w-full">
      {/* Compact Control Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-3 text-slate-900 shadow-xs space-y-2">
        {/* Top Row: Title + Hide Meanings + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <h2 className="text-xs sm:text-sm font-black text-slate-900">
              Basic &amp; Common Words
            </h2>
            <span className="text-[11px] font-bold text-slate-500">
              ({filteredWords.length}/{KOREAN_500_COMMON_WORDS.length})
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setHideMeanings((prev) => !prev);
                setRevealedIds(new Set());
              }}
              className={`text-[11px] font-extrabold flex items-center gap-1 cursor-pointer px-2.5 py-1 rounded-lg border transition-all shrink-0 ${
                hideMeanings
                  ? 'bg-amber-100 text-amber-950 border-amber-300'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              {hideMeanings ? <EyeOff className="w-3.5 h-3.5 text-amber-800" /> : <Eye className="w-3.5 h-3.5 text-slate-600" />}
              <span>{hideMeanings ? 'Show' : 'Hide'}</span>
            </button>

            <div className="relative flex-1 sm:w-52">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search Korean / Nepali..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-2.5 py-1 text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Row 1: Desktop POS Pills */}
        <div className="hidden md:flex items-center gap-1 overflow-x-auto pb-0.5">
          {POS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setPosFilter(tab.id);
                if (tab.id !== 'NOUN') setNounSubType('ALL');
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer border transition-all shrink-0 ${
                posFilter === tab.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Row 2: Mobile POS Dropdown + Noun Type & Particle Dropdowns */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-100">
          <div className="flex items-center gap-1.5 md:hidden">
            <label htmlFor="pos-filter-select" className="text-[11px] font-black text-slate-500 uppercase tracking-wide">
              Word:
            </label>
            <select
              id="pos-filter-select"
              value={posFilter}
              onChange={(e) => {
                const next = e.target.value as CommonPOSFilter;
                setPosFilter(next);
                if (next !== 'NOUN') setNounSubType('ALL');
              }}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-600 cursor-pointer"
            >
              {POS_TABS.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>
          {posFilter === 'NOUN' && (
            <div className="flex items-center gap-1.5">
              <label htmlFor="noun-subtype-select" className="text-[11px] font-black text-slate-500 uppercase tracking-wide">
                Type:
              </label>
              <select
                id="noun-subtype-select"
                value={nounSubType}
                onChange={(e) => setNounSubType(e.target.value as CommonNounSubType)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-600 cursor-pointer"
              >
                {NOUN_SUBTYPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <label htmlFor="particle-filter-select" className="text-[11px] font-black text-slate-500 uppercase tracking-wide">
              Particle:
            </label>
            <select
              id="particle-filter-select"
              value={particleFilter}
              onChange={(e) => setParticleFilter(e.target.value as CommonParticleType)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-600 cursor-pointer"
            >
              {PARTICLE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-[11px] font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer px-2 py-1 rounded-lg hover:bg-slate-100"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Words Grid (Clean 2-Column White Layout) */}
      <div className="bg-white text-slate-900 border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {filteredWords.length === 0 ? (
            <div className="col-span-full text-center py-10 text-slate-500 text-xs font-bold">
              No matching words found.
            </div>
          ) : (
            filteredWords.map(({ item, meta }) => {
              const isPlaying = playingId === item.id;
              const isHidden = hideMeanings && !revealedIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className="px-3.5 py-2.5 bg-white hover:bg-slate-50/70 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all flex items-center justify-between gap-3"
                >
                  {/* Left: Index + Hangul + Subtle Metadata */}
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11px] font-mono font-bold text-slate-400">{item.id}.</span>
                      <span className="text-base font-black font-kr text-slate-900 truncate">{item.word}</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 mt-0.5 pl-5 truncate">
                      {meta.pos} · {meta.particleTag}
                    </div>
                  </div>

                  {/* Right: Clean Meaning + Speaker Icon on the Right */}
                  <div className="flex items-center gap-2.5 shrink-0 max-w-[58%]">
                    {isHidden ? (
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3 text-slate-600" />
                        <span>Meaning</span>
                      </button>
                    ) : (
                      <div className="text-right min-w-0">
                        <div className="text-xs font-black text-slate-900 truncate">
                          {item.meaningNepali}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500 truncate">
                          {item.meaning} · {item.romanization}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => playPronunciation(item.word, item.id)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer shrink-0 ${
                        isPlaying
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200'
                      }`}
                      title="Listen Korean pronunciation"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
