// ============================================================
// COMPLETE TOPIK I (LEVEL 1: LESSONS 1-15 & LEVEL 2: LESSONS 16-30)
// 450 Authentic Words (225 Level 1 + 225 Level 2) + 60 Grammar Points
// With Hangul, Romanization, English, Nepali, POS & Examples
// ============================================================

import type { KoreanVocabItem } from './korean-vocab';
import { TOPIK1_LEVEL1_LESSONS } from './topik1-l1-data';
import { TOPIK1_LEVEL2_LESSONS } from './topik1-l2-data';

export interface TopikLessonDef {
  lesson: number;
  level: 'TOPIK1_L1' | 'TOPIK2';
  title: string;
  titleNp: string;
  words: {
    word: string;
    romanization: string;
    meaning: string;
    meaningNepali: string;
    partOfSpeech: 'Noun' | 'Verb' | 'Adjective' | 'Pronoun' | 'Adverb';
    topicCategory: string;
    exampleKo: string;
    exampleRo: string;
    exampleEn: string;
    exampleNp: string;
  }[];
  grammar: {
    title: string;
    pattern: string;
    en: string;
    np: string;
    exKo: string;
    exRo: string;
    exEn: string;
    exNp: string;
  }[];
}

export const TOPIK1_LESSONS_DATA: TopikLessonDef[] = [
  ...TOPIK1_LEVEL1_LESSONS,
  ...TOPIK1_LEVEL2_LESSONS,
];

export function getTopik1VocabItems(): KoreanVocabItem[] {
  const items: KoreanVocabItem[] = [];
  for (const l of TOPIK1_LESSONS_DATA) {
    l.words.forEach((w, idx) => {
      items.push({
        id: `${l.level === 'TOPIK1_L1' ? 'tp1' : 'tp2'}_l${l.lesson}_${idx + 1}`,
        lesson: l.lesson,
        level: l.level,
        word: w.word,
        romanization: w.romanization,
        meaning: w.meaning,
        meaningNepali: w.meaningNepali,
        partOfSpeech: w.partOfSpeech,
        topic: l.title,
        topicCategory: w.topicCategory,
        grammarSentences: [
          {
            korean: w.exampleKo,
            romanization: w.exampleRo,
            english: w.exampleEn,
            nepali: w.exampleNp,
          },
        ],
      });
    });
  }
  return items;
}
