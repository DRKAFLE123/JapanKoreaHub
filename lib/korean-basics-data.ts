// ============================================================
// KOREAN BASICS & TOPIK I MASTER DATASET
// - Hangul Consonants (19) & Vowels (21)
// - Complete Pronunciation Rules (Nepali + English Reference)
// - 50 Pronunciation Practice Words + 10-Question Quiz
// - Multi-Classified Vocabulary (Nouns w/ Sub-categories, Verbs,
//   Adjectives, Pronouns, Adverbs) for Basic & TOPIK I
// - Classified Grammar (Noun Grammar & Verb/Adj Grammar)
// - Basics -> TOPIK I Study Plan
// ============================================================

export interface HangulLetterItem {
  char: string;
  name: string;
  romanization: string;
  nepaliSound: string;
  category: 'BASIC_CONSONANT' | 'DOUBLE_CONSONANT' | 'BASIC_VOWEL' | 'COMPOUND_VOWEL';
  tipNp: string;
  sampleWord: string;
  sampleMeaningNp: string;
}

export const KOREAN_CONSONANTS: HangulLetterItem[] = [
  // 14 Basic Consonants
  { char: 'ㄱ', name: '기역 (Giyeok)', romanization: 'g / k', nepaliSound: 'ग / क्', category: 'BASIC_CONSONANT', tipNp: 'सुरुमा हल्का "ग/ख", बीचमा "ग", तल (फाच्छिम) मा "क्"।', sampleWord: '가방 (झोला)', sampleMeaningNp: '가방 = झोला' },
  { char: 'ㄴ', name: '니은 (Nieun)', romanization: 'n', nepaliSound: 'न / न्', category: 'BASIC_CONSONANT', tipNp: 'सधैँ "न" ध्वनि, फाच्छिममा आधा "न्"।', sampleWord: '나무 (रूख)', sampleMeaningNp: '나무 = रूख' },
  { char: 'ㄷ', name: '디귿 (Digeut)', romanization: 'd / t', nepaliSound: 'द / त्', category: 'BASIC_CONSONANT', tipNp: 'सुरुमा हल्का "थ/द", बीचमा "द", फाच्छिममा "त्"।', sampleWord: '다리 (खुट्टा/पुल)', sampleMeaningNp: '다리 = खुट्टा/पुल' },
  { char: 'ㄹ', name: '리을 (Rieul)', romanization: 'r / l', nepaliSound: 'र / ल्', category: 'BASIC_CONSONANT', tipNp: 'माथि वा स्वरको बीचमा "र", तल फाच्छिममा "ल्"।', sampleWord: '물 (पानी)', sampleMeaningNp: '물 = पानी' },
  { char: 'ㅁ', name: '미음 (Mieum)', romanization: 'm', nepaliSound: 'म / म्', category: 'BASIC_CONSONANT', tipNp: 'ओठ बन्द गरेर बोलिने "म" ध्वनि।', sampleWord: '모자 (टोपी)', sampleMeaningNp: '모자 = टोपी' },
  { char: 'ㅂ', name: '비읍 (Bieup)', romanization: 'b / p', nepaliSound: 'ब / प्', category: 'BASIC_CONSONANT', tipNp: 'सुरुमा "फ/ब", बीचमा "ब", फाच्छिममा "प्"।', sampleWord: '밥 (भात)', sampleMeaningNp: '밥 = भात' },
  { char: 'ㅅ', name: '시옷 (Siot)', romanization: 's / sh', nepaliSound: 'स / श् / त्', category: 'BASIC_CONSONANT', tipNp: 'सामान्यमा "स", ㅣ/ㅑ/ㅕ/ㅛ/ㅠ सँग "श", फाच्छिममा "त्"।', sampleWord: '사과 (स्याउ)', sampleMeaningNp: '사과 = स्याउ' },
  { char: 'ㅇ', name: '이응 (Ieung)', romanization: '- / ng', nepaliSound: 'साइलेन्ट / ङ्', category: 'BASIC_CONSONANT', tipNp: 'माथि आउँदा उच्चारण हुँदैन (साइलेन्ट), तल फाच्छिममा "ङ्"।', sampleWord: '방 (कोठा)', sampleMeaningNp: '방 = कोठा' },
  { char: 'ㅈ', name: '지읒 (Jieut)', romanization: 'j', nepaliSound: 'ज / छ / त्', category: 'BASIC_CONSONANT', tipNp: 'सुरुमा "छ/ज", बीचमा "ज", फाच्छिममा "त्"।', sampleWord: '집 (घर)', sampleMeaningNp: '집 = घर' },
  { char: 'ㅊ', name: '치읓 (Chieut)', romanization: 'ch', nepaliSound: 'छ (कडा)', category: 'BASIC_CONSONANT', tipNp: 'मुखबाट हावा फालेर बोलिने कडा "छ", फाच्छिममा "त्"।', sampleWord: '차 (चिया/गाडी)', sampleMeaningNp: '차 = चिया/गाडी' },
  { char: 'ㅋ', name: '키읔 (Kieuk)', romanization: 'k', nepaliSound: 'ख', category: 'BASIC_CONSONANT', tipNp: 'हावा फालेर बोलिने "ख", फाच्छिममा "क्"।', sampleWord: '코 (नाक)', sampleMeaningNp: '코 = नाक' },
  { char: 'ㅌ', name: '티읕 (Tieut)', romanization: 't', nepaliSound: 'थ', category: 'BASIC_CONSONANT', tipNp: 'हावा फालेर बोलिने "थ", फाच्छिममा "त्"।', sampleWord: '토마토 (गोलभेडा)', sampleMeaningNp: '토마토 = गोलभेडा' },
  { char: 'ㅍ', name: '피읖 (Pieup)', romanization: 'p', nepaliSound: 'फ', category: 'BASIC_CONSONANT', tipNp: 'हावा फालेर बोलिने "फ", फाच्छिममा "प्"।', sampleWord: '포도 (अंगुर)', sampleMeaningNp: '포도 = अंगुर' },
  { char: 'ㅎ', name: '히읗 (Hieut)', romanization: 'h', nepaliSound: 'ह', category: 'BASIC_CONSONANT', tipNp: 'माथि आउँदा "ह", फाच्छिममा "त्" (स्वर पछि साइलेन्ट)।', sampleWord: '하늘 (आकाश)', sampleMeaningNp: '하늘 = आकाश' },
  // 5 Double (Tense) Consonants
  { char: 'ㄲ', name: '쌍기역 (Ssang-giyeok)', romanization: 'kk', nepaliSound: 'क्क', category: 'DOUBLE_CONSONANT', tipNp: 'घाँटी कसेर जोर दिएर बोलिने कडा "क/क्क"।', sampleWord: '꽃 (फूल)', sampleMeaningNp: '꽃 = फूल' },
  { char: 'ㄸ', name: '쌍디귿 (Ssang-digeut)', romanization: 'tt', nepaliSound: 'त्त', category: 'DOUBLE_CONSONANT', tipNp: 'हावा ननिकाली कडासँग बोलिने "त/त्त"।', sampleWord: '딸기 (स्ट्रबेरी)', sampleMeaningNp: '딸기 = स्ट्रबेरी' },
  { char: 'ㅃ', name: '쌍비읍 (Ssang-bieup)', romanization: 'pp', nepaliSound: 'प्प', category: 'DOUBLE_CONSONANT', tipNp: 'ओठ कसेर हावा ननिकाली बोलिने कडा "प/प्प"।', sampleWord: '빵 (पाउरोटी)', sampleMeaningNp: '빵 = पाउरोटी' },
  { char: 'ㅆ', name: '쌍시옷 (Ssang-siot)', romanization: 'ss', nepaliSound: 'स्स', category: 'DOUBLE_CONSONANT', tipNp: 'धारिलो र कडा "स/स्स", फाच्छिममा "त्"।', sampleWord: '쓰다 (लेख्नु)', sampleMeaningNp: '쓰다 = लेख्नु' },
  { char: 'ㅉ', name: '쌍지읒 (Ssang-jieut)', romanization: 'jj', nepaliSound: 'च्च', category: 'DOUBLE_CONSONANT', tipNp: 'कडासँग दबाएर बोलिने "च/च्च"।', sampleWord: '짜다 (नुनिलो हुनु)', sampleMeaningNp: '짜다 = नुनिलो हुनु' },
];

export const KOREAN_VOWELS: HangulLetterItem[] = [
  // 10 Basic Vowels
  { char: 'ㅏ', name: '아 (a)', romanization: 'a', nepaliSound: 'आ', category: 'BASIC_VOWEL', tipNp: 'मुख पूरा खोलेर बोलिने "आ"।', sampleWord: '아기 (बच्चा)', sampleMeaningNp: '아기 = बच्चा' },
  { char: 'ㅑ', name: '야 (ya)', romanization: 'ya', nepaliSound: 'या', category: 'BASIC_VOWEL', tipNp: 'दुई धर्का भएकोले "य + आ = या"।', sampleWord: '야채 (तरकारी)', sampleMeaningNp: '야채 = तरकारी' },
  { char: 'ㅓ', name: '어 (eo)', romanization: 'eo', nepaliSound: 'अ', category: 'BASIC_VOWEL', tipNp: 'ओठ गोलो नपारी हल्का खोलेर "अ"।', sampleWord: '어머니 (आमा)', sampleMeaningNp: '어머니 = आमा' },
  { char: 'ㅕ', name: '여 (yeo)', romanization: 'yeo', nepaliSound: 'य', category: 'BASIC_VOWEL', tipNp: '"य + अ = य"।', sampleWord: '여름 (गर्मी)', sampleMeaningNp: '여름 = गर्मी याम' },
  { char: 'ㅗ', name: '오 (o)', romanization: 'o', nepaliSound: 'ओ', category: 'BASIC_VOWEL', tipNp: 'ओठ गोलो पारेर बोलिने "ओ"।', sampleWord: '오이 (काँक्रो)', sampleMeaningNp: '오이 = काँक्रो' },
  { char: 'ㅛ', name: '요 (yo)', romanization: 'yo', nepaliSound: 'यो', category: 'BASIC_VOWEL', tipNp: 'ओठ गोलो पारेर "यो"।', sampleWord: '요리 (खाना पकाउने)', sampleMeaningNp: '요리 = खाना पकाउनु' },
  { char: 'ㅜ', name: '우 (u)', romanization: 'u', nepaliSound: 'उ', category: 'BASIC_VOWEL', tipNp: 'ओठ चुच्चो पारेर "उ"।', sampleWord: '우유 (दूध)', sampleMeaningNp: '우유 = दूध' },
  { char: 'ㅠ', name: '유 (yu)', romanization: 'yu', nepaliSound: 'यु', category: 'BASIC_VOWEL', tipNp: 'ओठ चुच्चो पारेर "यु"।', sampleWord: '유리 (सिसा)', sampleMeaningNp: '유리 = सिसा' },
  { char: 'ㅡ', name: '으 (eu)', romanization: 'eu', nepaliSound: 'उ (तेर्सो)', category: 'BASIC_VOWEL', tipNp: 'दाँत मिलाएर ओठ तेर्सो पारी भित्रबाट "उ/इउ"।', sampleWord: '으뜸 (उत्कृष्ट)', sampleMeaningNp: '으뜸 = उत्कृष्ट' },
  { char: 'ㅣ', name: '이 (i)', romanization: 'i', nepaliSound: 'इ', category: 'BASIC_VOWEL', tipNp: 'ठाडो धर्को, सिधा "इ"।', sampleWord: '이름 (नाम)', sampleMeaningNp: '이름 = नाम' },
  // 11 Compound Vowels
  { char: 'ㅐ', name: '애 (ae)', romanization: 'ae', nepaliSound: 'ए / ऐ', category: 'COMPOUND_VOWEL', tipNp: 'ㅏ + ㅣ मिलेर अलि मुख खोलेर "ए"।', sampleWord: '개 (कुकुर)', sampleMeaningNp: '개 = कुकुर' },
  { char: 'ㅒ', name: '얘 (yae)', romanization: 'yae', nepaliSound: 'ये', category: 'COMPOUND_VOWEL', tipNp: 'ㅑ + ㅣ मिलेर "ये"।', sampleWord: '얘기 (कुराकानी)', sampleMeaningNp: '얘기 = कुराकानी' },
  { char: 'ㅔ', name: '에 (e)', romanization: 'e', nepaliSound: 'ए', category: 'COMPOUND_VOWEL', tipNp: 'ㅓ + ㅣ मिलेर छरितो "ए"।', sampleWord: '네 (हजुर)', sampleMeaningNp: '네 = हजुर' },
  { char: 'ㅖ', name: '예 (ye)', romanization: 'ye', nepaliSound: 'ये', category: 'COMPOUND_VOWEL', tipNp: 'ㅕ + ㅣ मिलेर "ये"।', sampleWord: '예쁘다 (सुन्दर)', sampleMeaningNp: '예쁘다 = सुन्दर' },
  { char: 'ㅘ', name: '와 (wa)', romanization: 'wa', nepaliSound: 'वा', category: 'COMPOUND_VOWEL', tipNp: 'ㅗ + ㅏ मिलेर "वा"।', sampleWord: '과일 (फलफूल)', sampleMeaningNp: '과일 = फलफूल' },
  { char: 'ㅙ', name: '왜 (wae)', romanization: 'wae', nepaliSound: 'वै / वे', category: 'COMPOUND_VOWEL', tipNp: 'ㅗ + ㅐ मिलेर "वे"।', sampleWord: '왜 (किन)', sampleMeaningNp: '왜 = किन' },
  { char: 'ㅚ', name: '외 (oe)', romanization: 'oe / we', nepaliSound: 'वे', category: 'COMPOUND_VOWEL', tipNp: 'ㅗ + ㅣ मिलेर आधुनिक बोलचालमा "वे"।', sampleWord: '외국 (विदेश)', sampleMeaningNp: '외국 = विदेश' },
  { char: 'ㅝ', name: '워 (wo)', romanization: 'wo', nepaliSound: 'व', category: 'COMPOUND_VOWEL', tipNp: 'ㅜ + ㅓ मिलेर "व"।', sampleWord: '병원 (अस्पताल)', sampleMeaningNp: '병원 = अस्पताल' },
  { char: 'ㅞ', name: '웨 (we)', romanization: 'we', nepaliSound: 'वे', category: 'COMPOUND_VOWEL', tipNp: 'ㅜ + ㅔ मिलेर "वे"।', sampleWord: '웨이터 (वेटर)', sampleMeaningNp: '웨이터 = वेटर' },
  { char: 'ㅟ', name: '위 (wi)', romanization: 'wi', nepaliSound: 'वि / उइ', category: 'COMPOUND_VOWEL', tipNp: 'ㅜ + ㅣ मिलेर "वि"।', sampleWord: '위 (माथि)', sampleMeaningNp: '위 = माथि' },
  { char: 'ㅢ', name: '의 (ui)', romanization: 'ui', nepaliSound: 'उइ / इ / ए', category: 'COMPOUND_VOWEL', tipNp: 'सुरुमा "उइ", बीचमा/व्यञ्जनसँग "इ", सम्बन्धकारकमा "ए"।', sampleWord: '의사 (डाक्टर)', sampleMeaningNp: '의사 = डाक्टर' },
];

// ────────────────────────────────────────────────────────────
// COMPLETE PRONUNCIATION RULES GUIDE (발음 규칙 - NEPALI + ENGLISH)
// ────────────────────────────────────────────────────────────
export interface PronunciationExample {
  written: string;
  spoken: string;
  nepaliPron: string;
  meaningEn: string;
  meaningNp: string;
  noteNp?: string;
}

export interface PronunciationSubSection {
  id: string;
  label: string;
  titleNp: string;
  titleEn: string;
  descriptionNp: string;
  descriptionEn: string;
  formula?: string;
  examples: PronunciationExample[];
  exceptions?: {
    titleNp: string;
    descriptionNp: string;
    items: PronunciationExample[];
  };
}

export interface PronunciationChapter {
  id: string;
  number: string;
  titleNp: string;
  titleEn: string;
  summaryNp: string;
  summaryEn: string;
  badge: string;
  batchimTable?: {
    letters: string;
    sound: string;
    nepaliSound: string;
    examples: { written: string; spoken: string; nepaliPron: string; meaningNp: string }[];
  }[];
  positionalRules?: {
    char: string;
    name: string;
    suruma: string;
    bichma: string;
    lastma: string;
    examples: {
      posLabel: string;
      word: string;
      reading: string;
      meaning: string;
    }[];
  }[];
  subSections?: PronunciationSubSection[];
}

export const KOREAN_PRONUNCIATION_CHAPTERS: PronunciationChapter[] = [
  {
    id: 'positional-consonants',
    number: '०',
    titleNp: '०. स्थानअनुसार व्यञ्जन उच्चारण नियम (सुरुमा, बीचमा र तल/अन्तिममा आउँदा)',
    titleEn: '0. Consonant Pronunciation Table (At the Start, Middle & Final Batchim)',
    summaryNp: 'कुनै पनि कोरियाली व्यञ्जन वर्ण शब्दको सुरुमा, बीचमा (स्वरहरूको बीच) र तल (फाच्छिम/अन्तिममा) आउँदा कसरी उच्चारण हुन्छ भन्ने सरल र स्पष्ट नेपाली तालिका:',
    summaryEn: 'Clean reference table showing how Korean consonants sound at the start of a word, between vowels in the middle, and at the bottom Batchim.',
    badge: 'सुरु · बीच · अन्तिम तालिका',
    positionalRules: [
      {
        char: 'ㄱ',
        name: '기역',
        suruma: 'ख / क',
        bichma: 'ग',
        lastma: 'क्',
        examples: [
          { posLabel: 'सुरु', word: '가방', reading: 'खाबाङ्', meaning: 'झोला' },
          { posLabel: 'बीच', word: '아기', reading: 'आगी', meaning: 'बच्चा' },
          { posLabel: 'अन्तिम', word: '수박', reading: 'सुबाक्', meaning: 'खरबुजा' },
        ],
      },
      {
        char: 'ㄷ',
        name: '디귿',
        suruma: 'थ / त',
        bichma: 'द',
        lastma: 'त्',
        examples: [
          { posLabel: 'सुरु', word: '다리', reading: 'थारी', meaning: 'खुट्टा / पुल' },
          { posLabel: 'बीच', word: '바다', reading: 'फादा', meaning: 'समुद्र' },
          { posLabel: 'अन्तिम', word: '곧', reading: 'खोत्', meaning: 'छिट्टै / तुरुन्तै' },
        ],
      },
      {
        char: 'ㅂ',
        name: '비읍',
        suruma: 'फ / प',
        bichma: 'ब',
        lastma: 'प्',
        examples: [
          { posLabel: 'सुरु', word: '바지', reading: 'फाजी', meaning: 'पाइन्ट' },
          { posLabel: 'बीच', word: '나비', reading: 'नाबी', meaning: 'पुतली' },
          { posLabel: 'अन्तिम', word: '밥', reading: 'फाप्', meaning: 'भात' },
        ],
      },
      {
        char: 'ㅈ',
        name: '지읒',
        suruma: 'छ / च',
        bichma: 'ज',
        lastma: 'त्',
        examples: [
          { posLabel: 'सुरु', word: '자다', reading: 'छादा', meaning: 'सुत्नु' },
          { posLabel: 'बीच', word: '사자', reading: 'साजा', meaning: 'सिंह' },
          { posLabel: 'अन्तिम', word: '낮', reading: 'नात्', meaning: 'दिउँसो' },
        ],
      },
      {
        char: 'ㄹ',
        name: '리을',
        suruma: 'र',
        bichma: 'र / ल',
        lastma: 'ल्',
        examples: [
          { posLabel: 'सुरु', word: '라면', reading: 'राम्यन्', meaning: 'चाउचाउ' },
          { posLabel: 'बीच', word: '나라', reading: 'नारा', meaning: 'देश' },
          { posLabel: 'अन्तिम', word: '물', reading: 'मुल्', meaning: 'पानी' },
        ],
      },
      {
        char: 'ㅇ',
        name: '이응',
        suruma: 'साइलेन्ट (उच्चारण हुँदैन)',
        bichma: 'साइलेन्ट (अक्षरको माथि)',
        lastma: 'ङ्',
        examples: [
          { posLabel: 'सुरु', word: '아이', reading: 'आइ', meaning: 'बच्चा' },
          { posLabel: 'बीच', word: '우유', reading: 'उयु', meaning: 'दूध' },
          { posLabel: 'अन्तिम', word: '방', reading: 'फाङ्', meaning: 'कोठा' },
        ],
      },
      {
        char: 'ㄴ',
        name: '니은',
        suruma: 'न',
        bichma: 'न',
        lastma: 'न्',
        examples: [
          { posLabel: 'सुरु', word: '나무', reading: 'नामु', meaning: 'रूख' },
          { posLabel: 'बीच', word: '바나나', reading: 'फानाना', meaning: 'केरा' },
          { posLabel: 'अन्तिम', word: '산', reading: 'सान्', meaning: 'पहाड' },
        ],
      },
      {
        char: 'ㅁ',
        name: '미음',
        suruma: 'म',
        bichma: 'म',
        lastma: 'म्',
        examples: [
          { posLabel: 'सुरु', word: '모자', reading: 'मोजा', meaning: 'टोपी' },
          { posLabel: 'बीच', word: '어머니', reading: 'अमनी', meaning: 'आमा' },
          { posLabel: 'अन्तिम', word: '밤', reading: 'फाम्', meaning: 'रात' },
        ],
      },
      {
        char: 'ㅅ',
        name: '시옷',
        suruma: 'स (तर 이/ㅑ/ㅕ/ㅛ/ㅠ सँग श)',
        bichma: 'स / श',
        lastma: 'त्',
        examples: [
          { posLabel: 'सुरु', word: '사과', reading: 'साग्वा', meaning: 'स्याउ' },
          { posLabel: 'बीच', word: '의사', reading: 'उइसा', meaning: 'डाक्टर' },
          { posLabel: 'अन्तिम', word: '옷', reading: 'ओत्', meaning: 'कपडा' },
        ],
      },
      {
        char: 'ㅊ',
        name: '치읓',
        suruma: 'छ (हावा फालेर कडा)',
        bichma: 'छ',
        lastma: 'त्',
        examples: [
          { posLabel: 'सुरु', word: '차', reading: 'छा', meaning: 'चिया / गाडी' },
          { posLabel: 'बीच', word: '기차', reading: 'खिछा', meaning: 'रेल' },
          { posLabel: 'अन्तिम', word: '꽃', reading: 'क्कोत्', meaning: 'फूल' },
        ],
      },
      {
        char: 'ㅋ',
        name: '키읔',
        suruma: 'ख (हावा फालेर कडा)',
        bichma: 'ख',
        lastma: 'क्',
        examples: [
          { posLabel: 'सुरु', word: '코', reading: 'खो', meaning: 'नाक' },
          { posLabel: 'बीच', word: '조카', reading: 'छोखा', meaning: 'भतिज / भान्जा' },
          { posLabel: 'अन्तिम', word: '부엌', reading: 'फुअक्', meaning: 'भान्सा' },
        ],
      },
      {
        char: 'ㅌ',
        name: '티읕',
        suruma: 'थ (हावा फालेर कडा)',
        bichma: 'थ',
        lastma: 'त्',
        examples: [
          { posLabel: 'सुरु', word: '토마토', reading: 'थोमाथो', meaning: 'गोलभेडा' },
          { posLabel: 'बीच', word: '노트', reading: 'नोथु', meaning: 'नोटबुक' },
          { posLabel: 'अन्तिम', word: '밑', reading: 'मित्', meaning: 'तल / मुनि' },
        ],
      },
      {
        char: 'ㅍ',
        name: '피읖',
        suruma: 'फ (हावा फालेर कडा)',
        bichma: 'फ',
        lastma: 'प्',
        examples: [
          { posLabel: 'सुरु', word: '포도', reading: 'फोदो', meaning: 'अंगुर' },
          { posLabel: 'बीच', word: '커피', reading: 'खफी', meaning: 'कफी' },
          { posLabel: 'अन्तिम', word: '앞', reading: 'आप्', meaning: 'अगाडि' },
        ],
      },
      {
        char: 'ㅎ',
        name: '히읗',
        suruma: 'ह',
        bichma: 'ह / प्रायः साइलेन्ट',
        lastma: 'त् / स्वर पछि साइलेन्ट',
        examples: [
          { posLabel: 'सुरु', word: '하늘', reading: 'हानुल्', meaning: 'आकाश' },
          { posLabel: 'बीच', word: '은행', reading: 'उनेङ्', meaning: 'बैंक' },
          { posLabel: 'अन्तिम', word: '좋다', reading: 'छोथा', meaning: 'राम्रो हुनु' },
        ],
      },
      {
        char: 'ㄲ / ㄸ / ㅃ / ㅆ / ㅉ',
        name: 'दोब्बर व्यञ्जन',
        suruma: 'क्क, त्त, प्प, स्स, च्च (तनावपूर्ण)',
        bichma: 'क्क, त्त, प्प, स्स, च्च',
        lastma: 'ㄲ→क्, ㅆ→त् (ㄸ, ㅃ, ㅉ फाच्छिममा हुँदैनन्)',
        examples: [
          { posLabel: 'सुरु', word: '빵', reading: 'प्पाङ्', meaning: 'पाउरोटी' },
          { posLabel: 'बीच', word: '오빠', reading: 'ओप्पा', meaning: 'दाइ (केटीले भन्ने)' },
          { posLabel: 'अन्तिम', word: '밖', reading: 'पाक्', meaning: 'बाहिर' },
        ],
      },
    ],
  },
  {
    id: 'single-batchim',
    number: '१',
    titleNp: '१. सिंगल फाच्छिमका ७ आधारभूत नियम (기본 받침 규칙)',
    titleEn: '1. Seven Basic Final Consonant (Batchim) Sounds',
    summaryNp: 'कोरियाली व्यञ्जन वर्ण १९ वटा भए तापनि शब्दको तल (फाच्छिममा) झुन्डिएर आउँदा केवल ७ वटा ध्वनिमा (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ) मात्र उच्चारण हुन्छन्।',
    summaryEn: 'Although Korean has 19 consonants, when placed at the bottom of a syllable (Batchim), they reduce to only 7 representative final sounds: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ.',
    badge: '7 Core Sounds',
    batchimTable: [
      {
        letters: 'ㄱ, ㄲ, ㅋ',
        sound: '[ㄱ]',
        nepaliSound: 'क्',
        examples: [
          { written: '밖', spoken: '[박]', nepaliPron: 'पाक्', meaningNp: 'बाहिर' },
          { written: '부엌', spoken: '[부억]', nepaliPron: 'फुअक्', meaningNp: 'भान्सा' },
        ],
      },
      {
        letters: 'ㄴ',
        sound: '[ㄴ]',
        nepaliSound: 'न्',
        examples: [
          { written: '산', spoken: '[산]', nepaliPron: 'सान्', meaningNp: 'पहाड' },
          { written: '눈', spoken: '[눈]', nepaliPron: 'नुन्', meaningNp: 'आँखा / हिउँ' },
        ],
      },
      {
        letters: 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ',
        sound: '[ㄷ]',
        nepaliSound: 'त्',
        examples: [
          { written: '옷', spoken: '[옫]', nepaliPron: 'ओत्', meaningNp: 'कपडा' },
          { written: '꽃', spoken: '[꼳]', nepaliPron: 'क्कोत्', meaningNp: 'फूल' },
          { written: '낮', spoken: '[낟]', nepaliPron: 'नात्', meaningNp: 'दिउँसो' },
        ],
      },
      {
        letters: 'ㄹ',
        sound: '[ㄹ]',
        nepaliSound: 'ल्',
        examples: [
          { written: '물', spoken: '[물]', nepaliPron: 'मुल्', meaningNp: 'पानी' },
          { written: '길', spoken: '[길]', nepaliPron: 'खिल्', meaningNp: 'बाटो' },
        ],
      },
      {
        letters: 'ㅁ',
        sound: '[ㅁ]',
        nepaliSound: 'म्',
        examples: [
          { written: '밤', spoken: '[밤]', nepaliPron: 'फाम्', meaningNp: 'रात / कटुस' },
          { written: '몸', spoken: '[몸]', nepaliPron: 'मोम्', meaningNp: 'शरीर' },
        ],
      },
      {
        letters: 'ㅂ, ㅍ',
        sound: '[ㅂ]',
        nepaliSound: 'प्',
        examples: [
          { written: '밥', spoken: '[밥]', nepaliPron: 'फाप्', meaningNp: 'भात' },
          { written: '앞', spoken: '[압]', nepaliPron: 'आप्', meaningNp: 'अगाडि' },
        ],
      },
      {
        letters: 'ㅇ',
        sound: '[ㅇ]',
        nepaliSound: 'ङ्',
        examples: [
          { written: '강', spoken: '[강]', nepaliPron: 'काङ्', meaningNp: 'नदी' },
          { written: '방', spoken: '[방]', nepaliPron: 'फाङ्', meaningNp: 'कोठा' },
        ],
      },
    ],
  },
  {
    id: 'linking',
    number: '२',
    titleNp: '२. स्वर वर्ण (ㅇ) सँग ठोक्किँदा हुने नियम (연음법칙 - Linking Rule)',
    titleEn: '2. Sound Linking Rule (Batchim + Vowel ㅇ)',
    summaryNp: 'फाच्छिमको लगत्तै पछाडि साइलेन्ट स्वर वर्ण "ㅇ" आयो भने तलको फाच्छिम माथि सरेर पूरा उच्चारण हुन्छ।',
    summaryEn: 'When a Batchim is immediately followed by a syllable starting with silent ㅇ (a vowel), the bottom consonant slides up to replace ㅇ.',
    badge: 'Linking Rule',
    subSections: [
      {
        id: 'linking-single',
        label: 'क',
        titleNp: 'क) सिंगल फाच्छिम + स्वर वर्ण (ㅇ)',
        titleEn: 'A) Single Batchim + Vowel (ㅇ)',
        descriptionNp: 'फाच्छिमको लगत्तै पछाडि "ㅇ" (स्वर वर्ण) आयो भने तलको फाच्छिम माथि सरेर पूरा उच्चारण हुन्छ।',
        descriptionEn: 'Single Batchim slides smoothly into the next syllable starting with ㅇ.',
        formula: 'Single Batchim + ㅇ → माथि सरेर पूरा उच्चारण',
        examples: [
          { written: '먹어요', spoken: '[머거요]', nepaliPron: 'मगयो', meaningEn: 'Eat', meaningNp: 'खान्छु' },
          { written: '있어요', spoken: '[이써요]', nepaliPron: 'इस्सयो', meaningEn: 'Have / Exist', meaningNp: 'छ / हुनुहुन्छ' },
          { written: '옷이', spoken: '[오시]', nepaliPron: 'ओसी', meaningEn: 'Clothes (subject)', meaningNp: 'कपडा (कर्ता)' },
          { written: '한국어', spoken: '[한구거]', nepaliPron: 'हान्गुग', meaningEn: 'Korean language', meaningNp: 'कोरियाली भाषा' },
        ],
        exceptions: {
          titleNp: 'अपवाद (Exceptions): ㅇ र ㅎ फाच्छिम',
          descriptionNp: 'फाच्छिम "ㅇ" माथि सर्दैन (जस्तै: 방에 → [방에] फाङे), र "ㅎ" फाच्छिम पछि स्वर आएमा ㅎ साइलेन्ट हुन्छ (जस्तै: 좋아요 → [조아요] छोआयो)।',
          items: [
            { written: '방에', spoken: '[방에]', nepaliPron: 'फाङे', meaningEn: 'In the room', meaningNp: 'कोठामा', noteNp: 'ㅇ फाच्छिम माथि सर्दैन' },
            { written: '좋아요', spoken: '[조아요]', nepaliPron: 'छोआयो', meaningEn: 'Good / Like it', meaningNp: 'राम्रो छ', noteNp: 'ㅎ साइलेन्ट हुन्छ' },
          ],
        },
      },
      {
        id: 'linking-double',
        label: 'ख',
        titleNp: 'ख) डबल फाच्छिम + स्वर वर्ण (ㅇ)',
        titleEn: 'B) Double Batchim + Vowel (ㅇ)',
        descriptionNp: 'डबल फाच्छिमको पछाडि स्वर वर्ण आएमा पहिलो वर्ण तल नै रहन्छ र दोस्रो वर्ण माथि सरेर उच्चारण हुन्छ।',
        descriptionEn: 'When a double Batchim meets a vowel (ㅇ), the first consonant stays at the bottom and the second moves up.',
        formula: 'Double Batchim (C₁C₂) + ㅇ → C₁ तल + C₂ माथि',
        examples: [
          { written: '닭이', spoken: '[달기]', nepaliPron: 'थाल्गी', meaningEn: 'Chicken (subject)', meaningNp: 'कुखुरा' },
          { written: '앉아요', spoken: '[안자요]', nepaliPron: 'आन्जायो', meaningEn: 'Sit down', meaningNp: 'बस्छु' },
          { written: '없어요', spoken: '[업써요]', nepaliPron: 'अप्सयो', meaningEn: 'Do not have', meaningNp: 'छैन', noteNp: 'ㅅ माथि सर्दा दोब्बर ㅆ बन्छ' },
          { written: '읽어요', spoken: '[일거요]', nepaliPron: 'इल्गयो', meaningEn: 'Read', meaningNp: 'पढ्छु' },
        ],
        exceptions: {
          titleNp: 'अपवाद (ㄶ, ㅀ): ㅎ साइलेन्ट नियम',
          descriptionNp: 'ㅎ साइलेन्ट भई ㄴ/ㄹ मात्र माथि सर्छ।',
          items: [
            { written: '많아요', spoken: '[마나요]', nepaliPron: 'मानायो', meaningEn: 'Many / A lot', meaningNp: 'धेरै छ', noteNp: 'ㅎ साइलेन्ट भई ㄴ माथि सर्छ' },
            { written: '싫어요', spoken: '[시러요]', nepaliPron: 'सिरयो', meaningEn: 'Dislike / Hate', meaningNp: 'मन पर्दैन', noteNp: 'ㅎ साइलेन्ट भई ㄹ माथि सर्छ' },
          ],
        },
      },
    ],
  },
  {
    id: 'double-batchim',
    number: '३',
    titleNp: '३. डबल फाच्छिम (겹받침) र व्यञ्जन ठोक्किँदा हुने नियम',
    titleEn: '3. Double Batchim + Consonant / Word-End Rules',
    summaryNp: 'डबल फाच्छिमको पछाडि व्यञ्जन वर्ण आउँदा वा शब्दको अन्त्यमा रहँदा दुवैमध्ये एउटा वर्णको मात्र उच्चारण हुन्छ।',
    summaryEn: 'When a double Batchim appears at the end of a word or before a consonant, only ONE of the two consonants is pronounced.',
    badge: 'Double Batchim',
    subSections: [
      {
        id: 'double-front',
        label: 'क',
        titleNp: 'क) अगाडिको वर्ण उच्चारण हुने समूह (ㄳ, ㄵ, ㄶ, ㄼ, ㄽ, ㄾ, ㅀ, ㅄ)',
        titleEn: 'A) Front Consonant Pronounced (ㄳ, ㄵ, ㄶ, ㄼ, ㄽ, ㄾ, ㅀ, ㅄ)',
        descriptionNp: 'यी ८ वटा डबल फाच्छिममा सामान्यतया अगाडिको (पहिलो) वर्ण मात्र उच्चारण हुन्छ।',
        descriptionEn: 'In these 8 double Batchims, the first (left) consonant is pronounced.',
        formula: 'ㄳ→[ㄱ], ㄵ→[ㄴ], ㄼ→[ㄹ], ㅄ→[ㅂ]',
        examples: [
          { written: '몫', spoken: '[목]', nepaliPron: 'मोक्', meaningEn: 'Share / Portion', meaningNp: 'भाग / हिस्सा' },
          { written: '앉다', spoken: '[안따]', nepaliPron: 'आन्ता', meaningEn: 'To sit', meaningNp: 'बस्नु' },
          { written: '여덟', spoken: '[여덜]', nepaliPron: 'यदल्', meaningEn: 'Eight (8)', meaningNp: 'आठ (८)' },
          { written: '없다', spoken: '[업따]', nepaliPron: 'अप्ता', meaningEn: 'To not exist', meaningNp: 'नहुनु / छैन' },
        ],
      },
      {
        id: 'double-back',
        label: 'ख',
        titleNp: 'ख) पछाडिको वर्ण उच्चारण हुने समूह (ㄻ, ㄿ, र सामान्यतया ㄺ)',
        titleEn: 'B) Back Consonant Pronounced (ㄻ, ㄿ, and usually ㄺ)',
        descriptionNp: 'यी ३ वटा डबल फाच्छिममा सामान्यतया पछाडिको (दोस्रो) वर्ण उच्चारण हुन्छ।',
        descriptionEn: 'In these 3 double Batchims, the second (right) consonant is pronounced.',
        formula: 'ㄻ→[ㅁ], ㄿ→[ㅂ], ㄺ→[ㄱ]',
        examples: [
          { written: '삶', spoken: '[삼]', nepaliPron: 'साम्', meaningEn: 'Life', meaningNp: 'जीवन' },
          { written: '젊다', spoken: '[점따]', nepaliPron: 'छम्ता', meaningEn: 'To be young', meaningNp: 'जवान हुनु' },
          { written: '읊다', spoken: '[읍따]', nepaliPron: 'उप्ता', meaningEn: 'To recite', meaningNp: 'वाचन गर्नु' },
          { written: '읽다', spoken: '[익따]', nepaliPron: 'इक्ता', meaningEn: 'To read', meaningNp: 'पढ्नु' },
          { written: '닭', spoken: '[닥]', nepaliPron: 'थाक्', meaningEn: 'Chicken', meaningNp: 'कुखुरा' },
        ],
      },
      {
        id: 'double-exceptions',
        label: 'ग',
        titleNp: 'ग) डबल फाच्छिमका मुख्य अपवादहरू (Exceptions)',
        titleEn: 'C) Key Double Batchim Exceptions',
        descriptionNp: 'विशेष क्रिया र पछाडि "ㄱ" ठोक्किँदा हुने महत्त्वपूर्ण अपवादहरू:',
        descriptionEn: 'Important exceptions for ㄺ + ㄱ, 밟다, and 넓다 compounds.',
        examples: [
          { written: '읽고', spoken: '[일꼬]', nepaliPron: 'इल्क्को', meaningEn: 'Read and...', meaningNp: 'पढेर...', noteNp: '१. ㄺ + ㄱ ठोक्किँदा ㄹ उच्चारण हुन्छ' },
          { written: '맑고', spoken: '[말꼬]', nepaliPron: 'माल्क्को', meaningEn: 'Clear and...', meaningNp: 'सफा र...', noteNp: '१. ㄺ + ㄱ ठोक्किँदा ㄹ उच्चारण हुन्छ' },
          { written: '밟다', spoken: '[밥따]', nepaliPron: 'फाप्ता', meaningEn: 'To step on', meaningNp: 'टेक्नु', noteNp: '२. 밟다 मा ㄼ भए पनि ㅂ उच्चारण हुन्छ' },
          { written: '밟고', spoken: '[밥꼬]', nepaliPron: 'फाप्क्को', meaningEn: 'Step on and...', meaningNp: 'टेकेर...', noteNp: '२. 밟고 मा ㅂ उच्चारण हुन्छ' },
          { written: '넓다', spoken: '[널따]', nepaliPron: 'नल्ता', meaningEn: 'To be wide', meaningNp: 'फराकिलो हुनु', noteNp: '३. सामान्यमा ㄹ उच्चारण' },
          { written: '넓죽하다', spoken: '[넙쭈카다]', nepaliPron: 'नप्जुखादा', meaningEn: 'Flat and wide', meaningNp: 'चाप्टो र फराकिलो', noteNp: '३. 넓죽하다 / 넓둥글다 मा ㅂ उच्चारण' },
        ],
      },
    ],
  },
  {
    id: 'consonant-changes',
    number: '४',
    titleNp: '४. व्यञ्जनहरू एक-आपसमा ठोक्किँदा हुने परिवर्तनहरू (자음 동화 र अन्य)',
    titleEn: '4. Consonant Assimilation & Sound Changes',
    summaryNp: 'दुई अक्षरका व्यञ्जनहरू सँगै ठोक्किँदा कठोर ध्वनि (경음화), नासिकीकरण (비음화), ल-ध्वनि (유음화), महाप्राण (격음화) र तालव्य (구개음화) बन्ने नियमहरू।',
    summaryEn: 'When adjacent consonants collide across syllables, they undergo Tensification, Nasalization, Liquidization, Aspiration, or Palatalization.',
    badge: '6 Sound Rules',
    subSections: [
      {
        id: 'tensification',
        label: 'क',
        titleNp: 'क) कठोर ध्वनि बन्ने नियम (경음화 - Tensification)',
        titleEn: 'A) Tensification (경음화)',
        descriptionNp: 'फाच्छिम ㄱ, ㄷ, ㅂ को लगत्तै पछाडि ㄱ, ㄷ, ㅂ, ㅅ, ㅈ ठोक्किएमा पछाडिको व्यञ्जन दोब्बर (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) उच्चारण हुन्छ।',
        descriptionEn: 'After stop Batchims (ㄱ, ㄷ, ㅂ), plain consonants ㄱ, ㄷ, ㅂ, ㅅ, ㅈ harden into ㄲ, ㄸ, ㅃ, ㅆ, ㅉ.',
        formula: '[ㄱ, ㄷ, ㅂ] + ㄱ,ㄷ,ㅂ,ㅅ,ㅈ → ㄲ, ㄸ, ㅃ, ㅆ, ㅉ',
        examples: [
          { written: '학교', spoken: '[학꾜]', nepaliPron: 'हाक्क्क्यो', meaningEn: 'School', meaningNp: 'विद्यालय' },
          { written: '식당', spoken: '[식땅]', nepaliPron: 'सिक्त्ताङ्', meaningEn: 'Restaurant', meaningNp: 'रेस्टुरेन्ट' },
          { written: '국밥', spoken: '[국빱]', nepaliPron: 'खुक्प्पाप्', meaningEn: 'Soup with rice', meaningNp: 'झोल र भात' },
          { written: '학생', spoken: '[학쌩]', nepaliPron: 'हाक्स्सैङ्', meaningEn: 'Student', meaningNp: 'विद्यार्थी' },
        ],
      },
      {
        id: 'nasalization',
        label: 'ख',
        titleNp: 'ख) नासिकीकरण नियम (비음화 - Nasalization)',
        titleEn: 'B) Nasalization (비음화)',
        descriptionNp: 'फाच्छिम ㄱ, ㄷ, ㅂ को लगत्तै पछाडि ㄴ वा ㅁ ठोक्किएमा फाच्छिम क्रमशः ㅇ, ㄴ, ㅁ मा बदलिन्छ।',
        descriptionEn: 'Stop Batchims ㄱ, ㄷ, ㅂ soften into nasal ㅇ, ㄴ, ㅁ before ㄴ or ㅁ.',
        formula: 'ㄱ→[ㅇ] • ㄷ→[ㄴ] • ㅂ→[ㅁ] (पछाडि ㄴ/ㅁ आउँदा)',
        examples: [
          { written: '한국말', spoken: '[한궁말]', nepaliPron: 'हान्गुङ्माल्', meaningEn: 'Korean speech', meaningNp: 'कोरियाली बोली', noteNp: 'ㄱ + ㅁ → [ㅇ]' },
          { written: '작년', spoken: '[장년]', nepaliPron: 'छाङ्न्यन्', meaningEn: 'Last year', meaningNp: 'गएको वर्ष', noteNp: 'ㄱ + ㄴ → [ㅇ]' },
          { written: '닫는다', spoken: '[단는다]', nepaliPron: 'थान्नुन्दा', meaningEn: 'Closes', meaningNp: 'बन्द गर्छ', noteNp: 'ㄷ + ㄴ → [ㄴ]' },
          { written: '믿는다', spoken: '[민는다]', nepaliPron: 'मिन्नुन्दा', meaningEn: 'Believes', meaningNp: 'विश्वास गर्छ', noteNp: 'ㄷ + ㄴ → [ㄴ]' },
          { written: '합니다', spoken: '[함니다]', nepaliPron: 'हाम्निदा', meaningEn: 'Does (formal)', meaningNp: 'गर्छु / गर्नुहुन्छ', noteNp: 'ㅂ + ㄴ → [ㅁ]' },
          { written: '입맛', spoken: '[임맏]', nepaliPron: 'इम्मात्', meaningEn: 'Appetite / Taste', meaningNp: 'मुखको स्वाद', noteNp: 'ㅂ + ㅁ → [ㅁ]' },
        ],
      },
      {
        id: 'liquidization',
        label: 'ग',
        titleNp: 'ग) "ㄹ" र "ㄴ" ठोक्किँदा (유음화 - Liquidization)',
        titleEn: 'C) Liquidization (유음화: ㄴ + ㄹ / ㄹ + ㄴ)',
        descriptionNp: 'ㄴ र ㄹ जुनसुकै क्रममा सँगै ठोक्किए पनि दुवैको उच्चारण "ㄹ" (ल्) हुन्छ।',
        descriptionEn: 'Whenever ㄴ and ㄹ meet in either order, both become ㄹ [l-l].',
        formula: 'ㄴ + ㄹ  वा  ㄹ + ㄴ → [ㄹ + ㄹ]',
        examples: [
          { written: '신라', spoken: '[실라]', nepaliPron: 'सिल्ला', meaningEn: 'Silla Dynasty', meaningNp: 'सिल्ला राज्य' },
          { written: '설날', spoken: '[설랄]', nepaliPron: 'सल्लाल्', meaningEn: 'Korean New Year', meaningNp: 'कोरियाली नयाँ वर्ष' },
          { written: '연락', spoken: '[열락]', nepaliPron: 'यल्लाक्', meaningEn: 'Contact', meaningNp: 'सम्पर्क' },
        ],
        exceptions: {
          titleNp: 'अपवाद: संयुक्त शब्दमा ㄴ + ㄹ → [ㄴ + ㄴ]',
          descriptionNp: 'केही संयुक्त शब्दहरूमा ㄴ + ㄹ ठोक्किँदा ㄹ नै ㄴ बन्छ:',
          items: [
            { written: '생산량', spoken: '[생산냥]', nepaliPron: 'सैङ्सान्न्न्याङ्', meaningEn: 'Production volume', meaningNp: 'उत्पादन परिमाण', noteNp: 'ㄹ → ㄴ बन्यो' },
            { written: '입원료', spoken: '[이붠뇨]', nepaliPron: 'इब्वन्न्यो', meaningEn: 'Hospitalization fee', meaningNp: 'अस्पताल भर्ना शुल्क', noteNp: 'ㄹ → ㄴ बन्यो' },
          ],
        },
      },
      {
        id: 'rieul-nasalization',
        label: 'घ',
        titleNp: 'घ) ㅁ, ㅇ, ㄱ, ㅂ + ㄹ ठोक्किँदा',
        titleEn: 'D) ㄹ Changing to ㄴ After ㅁ, ㅇ, ㄱ, ㅂ',
        descriptionNp: 'फाच्छिम ㅁ, ㅇ, ㄱ, ㅂ को लगत्तै पछाडि ㄹ ठोक्किएमा ㄹ को उच्चारण "ㄴ" (न्) मा बदलिन्छ (र ㄱ/ㅂ पनि क्रमशः ㅇ/ㅁ बन्छन्)।',
        descriptionEn: 'After ㅁ/ㅇ/ㄱ/ㅂ, initial ㄹ becomes ㄴ; and ㄱ/ㅂ also nasalize to ㅇ/ㅁ.',
        formula: 'ㅁ/ㅇ + ㄹ → [ㅁ/ㅇ + ㄴ] • ㄱ/ㅂ + ㄹ → [ㅇ/ㅁ + ㄴ]',
        examples: [
          { written: '종로', spoken: '[종노]', nepaliPron: 'छोङ्नो', meaningEn: 'Jongno (place)', meaningNp: 'छोङ्नो (ठाउँ)' },
          { written: '음료수', spoken: '[음뇨수]', nepaliPron: 'उम्न्योसु', meaningEn: 'Beverage', meaningNp: 'पेय पदार्थ' },
          { written: '국립', spoken: '[궁닙]', nepaliPron: 'खुङ्निप्', meaningEn: 'National', meaningNp: 'राष्ट्रिय', noteNp: 'ㄱ→ㅇ र ㄹ→ㄴ भयो' },
          { written: '입력', spoken: '[임녁]', nepaliPron: 'इम्न्यक्', meaningEn: 'Input / Entry', meaningNp: 'इन्पुट / प्रविष्टि', noteNp: 'ㅂ→ㅁ र ㄹ→ㄴ भयो' },
        ],
      },
      {
        id: 'aspiration',
        label: 'ङ',
        titleNp: 'ङ) महाप्राण बन्ने नियम (격음화 - Aspiration)',
        titleEn: 'E) Aspiration (격음화: ㅎ + ㄱ,ㄷ,ㅂ,ㅈ)',
        descriptionNp: 'फाच्छिम ㅎ (वा ㄶ, ㅀ) को अघि वा पछि ㄱ, ㄷ, ㅂ, ㅈ ठोक्किएमा ती वर्णहरू मिलेर ㅋ, ㅌ, ㅍ, ㅊ बन्छन्।',
        descriptionEn: 'When ㅎ combines with ㄱ, ㄷ, ㅂ, ㅈ (before or after), they fuse into aspirated ㅋ, ㅌ, ㅍ, ㅊ.',
        formula: 'ㅎ + ㄱ,ㄷ,ㅂ,ㅈ (वा उल्टो) → ㅋ, ㅌ, ㅍ, ㅊ',
        examples: [
          { written: '좋다', spoken: '[조타]', nepaliPron: 'छोथा', meaningEn: 'To be good', meaningNp: 'राम्रो हुनु' },
          { written: '많다', spoken: '[만타]', nepaliPron: 'मान्था', meaningEn: 'To be many', meaningNp: 'धेरै हुनु' },
          { written: '축하', spoken: '[추카]', nepaliPron: 'छुखा', meaningEn: 'Congratulations', meaningNp: 'बधाई' },
          { written: '입학', spoken: '[이팍]', nepaliPron: 'इफाक्', meaningEn: 'School admission', meaningNp: 'भर्ना' },
        ],
      },
      {
        id: 'palatalization',
        label: 'च',
        titleNp: 'च) ㄷ/ㅌ + 이 ठोक्किँदा (구개음화 - Palatalization)',
        titleEn: 'F) Palatalization (구개음화: ㄷ/ㅌ + 이/히)',
        descriptionNp: 'फाच्छिम ㄷ वा ㅌ को लगत्तै पछाडि "이" (वा 히) आएमा क्रमशः ㅈ र ㅊ उच्चारण हुन्छ।',
        descriptionEn: 'When Batchim ㄷ or ㅌ is followed by 이 (or 히), they shift to [지] and [치].',
        formula: 'ㄷ + 이 → [지] • ㅌ + 이 → [치] • ㄷ + 히 → [치]',
        examples: [
          { written: '같이', spoken: '[가치]', nepaliPron: 'खाछी', meaningEn: 'Together', meaningNp: 'सँगै' },
          { written: '굳이', spoken: '[구지]', nepaliPron: 'खुजी', meaningEn: 'Intentionally', meaningNp: 'जबर्जस्ती / खासगरी' },
          { written: '닫히다', spoken: '[다치다]', nepaliPron: 'थाछिदा', meaningEn: 'To be closed', meaningNp: 'बन्द हुनु' },
        ],
      },
    ],
  },
  {
    id: 'special-exceptions',
    number: '५',
    titleNp: '५. अन्य महत्त्वपूर्ण विशेष अपवाद र नियमहरू (Special Rules)',
    titleEn: '5. Special Pronunciation Rules & Exceptions',
    summaryNp: '의 (उइ/इ/ए) को तीनवटा उच्चारण, 사이시옷 (बीचमा आउने ㅅ) नियम र ㅇ + ㅎ कमजोर हुने अवस्थाहरू।',
    summaryEn: 'Covers the 3 pronunciations of 의, Sai-siot (사이시옷) compound rules, and weak ㅎ after ㅇ.',
    badge: 'Exceptions',
    subSections: [
      {
        id: 'ui-rule',
        label: '१',
        titleNp: '१. 의 (Ui) को तीन उच्चारण नियम',
        titleEn: '1. Three Pronunciations of 의',
        descriptionNp: 'शब्दको सुरुमा [의] (उइ), व्यञ्जनसँग वा बीच/अन्त्यमा [이] (इ), र सम्बन्धकारक "को" अर्थ दिँदा [에] (ए) उच्चारण हुन्छ।',
        descriptionEn: 'Word-initial [의], after consonant/non-initial [이], and possessive particle [에].',
        examples: [
          { written: '의사', spoken: '[의사]', nepaliPron: 'उइसा', meaningEn: 'Doctor', meaningNp: 'डाक्टर', noteNp: 'शब्दको सुरुमा [의]' },
          { written: '희망', spoken: '[히망]', nepaliPron: 'हिमाङ्', meaningEn: 'Hope', meaningNp: 'आशा', noteNp: 'व्यञ्जनसँग [이]' },
          { written: '우리들의', spoken: '[우리드레]', nepaliPron: 'उरीदुरे', meaningEn: 'Of us / Our', meaningNp: 'हाम्रो', noteNp: 'सम्बन्धकारक "को" मा [에]' },
        ],
      },
      {
        id: 'saisiot-rule',
        label: '२',
        titleNp: '२. 사이시옷 (बीचमा आउने ㅅ) नियम',
        titleEn: '2. Sai-siot (사이시옷) Compound Rule',
        descriptionNp: 'दुई शब्द जोडिँदा बीचमा ㅅ फाच्छिम आएमा पछाडिको व्यञ्जन दोब्बर उच्चारण हुन्छ वा स्वर अघि ㄴ/ㄴ+ㄴ थपिन्छ।',
        descriptionEn: 'When compound nouns take ㅅ in between, the following consonant tenses or ㄴ is added before a vowel.',
        examples: [
          { written: '냇가', spoken: '[내까]', nepaliPron: 'नैक्का', meaningEn: 'Riverside', meaningNp: 'खोलाको किनार' },
          { written: '나뭇잎', spoken: '[나문닙]', nepaliPron: 'नामुन्निप्', meaningEn: 'Tree leaf', meaningNp: 'रूखको पात' },
        ],
      },
      {
        id: 'ng-h-rule',
        label: '३',
        titleNp: '३. अन्त्यमा "ㅇ" फाच्छिम + "ㅎ" ठोक्किँदा',
        titleEn: '3. Weakening of ㅎ After ㅇ',
        descriptionNp: 'स्वर वा ㅇ पछि आउने ㅎ को उच्चारण कहिलेकाहीँ कमजोर भएर साइलेन्ट जस्तै सुनिन्छ।',
        descriptionEn: 'Intervocalic ㅎ or ㅎ in casual speech weakens/drops smoothly.',
        examples: [
          { written: '종이', spoken: '[종이]', nepaliPron: 'छोङी', meaningEn: 'Paper', meaningNp: 'कागज', noteNp: 'ㅇ फाच्छिम माथि सर्दैन' },
          { written: '좋아하는', spoken: '[조아하는]', nepaliPron: 'छोआहानुन्', meaningEn: 'Favorite / Liking', meaningNp: 'मन पराउने', noteNp: 'पहिलो ㅎ साइलेन्ट हुन्छ' },
        ],
      },
    ],
  },
];

// 50 Important EPS-TOPIK & TOPIK I Pronunciation Words
export interface PronunciationWord50 {
  id: number;
  written: string;
  spoken: string;
  nepaliPron: string;
  meaningEn: string;
  meaningNp: string;
  rule: string;
}

export const PRONUNCIATION_50_WORDS: PronunciationWord50[] = [
  { id: 1, written: '한국어', spoken: '[한구거]', nepaliPron: 'हान्गुग', meaningEn: 'Korean language', meaningNp: 'कोरियाली भाषा', rule: '연음 (Linking)' },
  { id: 2, written: '먹어요', spoken: '[머거요]', nepaliPron: 'मगयो', meaningEn: 'Eat', meaningNp: 'खान्छु', rule: '연음 (Linking)' },
  { id: 3, written: '있어요', spoken: '[이써요]', nepaliPron: 'इस्सयो', meaningEn: 'Exist / Have', meaningNp: 'छ', rule: '연음 (Linking)' },
  { id: 4, written: '없어요', spoken: '[업써요]', nepaliPron: 'अप्सयो', meaningEn: 'Do not have', meaningNp: 'छैन', rule: '겹받침 연음' },
  { id: 5, written: '좋아요', spoken: '[조아요]', nepaliPron: 'छोआयो', meaningEn: 'Good', meaningNp: 'राम्रो छ', rule: 'ㅎ 탈락 (Silent ㅎ)' },
  { id: 6, written: '많아요', spoken: '[마나요]', nepaliPron: 'मानायो', meaningEn: 'Many', meaningNp: 'धेरै छ', rule: 'ㅎ 탈락 + 연음' },
  { id: 7, written: '싫어요', spoken: '[시러요]', nepaliPron: 'सिरयो', meaningEn: 'Dislike', meaningNp: 'मन पर्दैन', rule: 'ㅎ 탈락 + 연음' },
  { id: 8, written: '앉아요', spoken: '[안자요]', nepaliPron: 'आन्जायो', meaningEn: 'Sit', meaningNp: 'बस्छु', rule: '겹받침 연음' },
  { id: 9, written: '읽어요', spoken: '[일거요]', nepaliPron: 'इल्गयो', meaningEn: 'Read', meaningNp: 'पढ्छु', rule: '겹받침 연음' },
  { id: 10, written: '닭이', spoken: '[달기]', nepaliPron: 'थाल्गी', meaningEn: 'Chicken (subj.)', meaningNp: 'कुखुरा', rule: '겹받침 연음' },
  { id: 11, written: '학교', spoken: '[학꾜]', nepaliPron: 'हाक्क्क्यो', meaningEn: 'School', meaningNp: 'विद्यालय', rule: '경음화 (Tensification)' },
  { id: 12, written: '식당', spoken: '[식땅]', nepaliPron: 'सिक्त्ताङ्', meaningEn: 'Restaurant / Canteen', meaningNp: 'रेस्टुरेन्ट / भोजनालय', rule: '경음화 (Tensification)' },
  { id: 13, written: '학생', spoken: '[학쌩]', nepaliPron: 'हाक्स्सैङ्', meaningEn: 'Student', meaningNp: 'विद्यार्थी', rule: '경음화 (Tensification)' },
  { id: 14, written: '국밥', spoken: '[국빱]', nepaliPron: 'खुक्प्पाप्', meaningEn: 'Soup & rice', meaningNp: 'झोल र भात', rule: '경음화 (Tensification)' },
  { id: 15, written: '숙제', spoken: '[숙쩨]', nepaliPron: 'सुक्च्चे', meaningEn: 'Homework', meaningNp: 'गृहकार्य', rule: '경음화 (Tensification)' },
  { id: 16, written: '작업복', spoken: '[자겁뽁]', nepaliPron: 'छागप्प्पोक्', meaningEn: 'Work uniform', meaningNp: 'कामको लुगा', rule: '경음화 (Tensification)' },
  { id: 17, written: '월급', spoken: '[월급]', nepaliPron: 'वल्गुप्', meaningEn: 'Monthly salary', meaningNp: 'मासिक तलब', rule: '기본 받침' },
  { id: 18, written: '한국말', spoken: '[한궁말]', nepaliPron: 'हान्गुङ्माल्', meaningEn: 'Korean speech', meaningNp: 'कोरियाली बोली', rule: '비음화 (Nasalization)' },
  { id: 19, written: '작년', spoken: '[장년]', nepaliPron: 'छाङ्न्यन्', meaningEn: 'Last year', meaningNp: 'गएको वर्ष', rule: '비음화 (Nasalization)' },
  { id: 20, written: '합니다', spoken: '[함니다]', nepaliPron: 'हाम्निदा', meaningEn: 'Do (formal)', meaningNp: 'गर्छु', rule: '비음화 (Nasalization)' },
  { id: 21, written: '입니다', spoken: '[임니다]', nepaliPron: 'इम्निदा', meaningEn: 'Am / Is (formal)', meaningNp: 'हो / हुँ', rule: '비음화 (Nasalization)' },
  { id: 22, written: '입맛', spoken: '[임맏]', nepaliPron: 'इम्मात्', meaningEn: 'Appetite', meaningNp: 'स्वाद / भोक', rule: '비음화 + 받침' },
  { id: 23, written: '닫는다', spoken: '[단는다]', nepaliPron: 'थान्नुन्दा', meaningEn: 'Close', meaningNp: 'बन्द गर्छ', rule: '비음화 (Nasalization)' },
  { id: 24, written: '믿는다', spoken: '[민는다]', nepaliPron: 'मिन्नुन्दा', meaningEn: 'Believe', meaningNp: 'विश्वास गर्छ', rule: '비음화 (Nasalization)' },
  { id: 25, written: '국물', spoken: '[궁물]', nepaliPron: 'खुङ्मुल्', meaningEn: 'Broth / Soup', meaningNp: 'झोल', rule: '비음화 (Nasalization)' },
  { id: 26, written: '업무', spoken: '[엄무]', nepaliPron: 'अम्मु', meaningEn: 'Work duty', meaningNp: 'कार्य / ड्युटी', rule: '비음화 (Nasalization)' },
  { id: 27, written: '설날', spoken: '[설랄]', nepaliPron: 'सल्लाल्', meaningEn: 'Lunar New Year', meaningNp: 'कोरियाली नयाँ वर्ष', rule: '유음화 (Liquidization)' },
  { id: 28, written: '연락', spoken: '[열락]', nepaliPron: 'यल्लाक्', meaningEn: 'Contact', meaningNp: 'सम्पर्क', rule: '유음화 (Liquidization)' },
  { id: 29, written: '편리하다', spoken: '[펼리하다]', nepaliPron: 'फ्यल्लिहादा', meaningEn: 'Convenient', meaningNp: 'सुविधाजनक', rule: '유음화 (Liquidization)' },
  { id: 30, written: '생산량', spoken: '[생산냥]', nepaliPron: 'सैङ्सान्न्न्याङ्', meaningEn: 'Production output', meaningNp: 'उत्पादन मात्रा', rule: '유음화 예외 (Exception)' },
  { id: 31, written: '음료수', spoken: '[음뇨수]', nepaliPron: 'उम्न्योसु', meaningEn: 'Beverage', meaningNp: 'पेय पदार्थ', rule: 'ㄹ의 비음화' },
  { id: 32, written: '종로', spoken: '[종노]', nepaliPron: 'छोङ्नो', meaningEn: 'Jongno', meaningNp: 'छोङ्नो', rule: 'ㄹ의 비음화' },
  { id: 33, written: '국립', spoken: '[궁닙]', nepaliPron: 'खुङ्निप्', meaningEn: 'National', meaningNp: 'राष्ट्रिय', rule: 'ㄱ+ㄹ → ㅇ+ㄴ' },
  { id: 34, written: '입력', spoken: '[임녁]', nepaliPron: 'इम्न्यक्', meaningEn: 'Input', meaningNp: 'प्रविष्टि', rule: 'ㅂ+ㄹ → ㅁ+ㄴ' },
  { id: 35, written: '좋다', spoken: '[조타]', nepaliPron: 'छोथा', meaningEn: 'Good', meaningNp: 'राम्रो हुनु', rule: '격음화 (Aspiration)' },
  { id: 36, written: '많다', spoken: '[만타]', nepaliPron: 'मान्था', meaningEn: 'Many', meaningNp: 'धेरै हुनु', rule: '격음화 (Aspiration)' },
  { id: 37, written: '축하하다', spoken: '[추카하다]', nepaliPron: 'छुखाहादा', meaningEn: 'Congratulate', meaningNp: 'बधाई दिनु', rule: '격음화 (Aspiration)' },
  { id: 38, written: '입학', spoken: '[이팍]', nepaliPron: 'इफाक्', meaningEn: 'School entry', meaningNp: 'भर्ना', rule: '격음화 (Aspiration)' },
  { id: 39, written: '따뜻하다', spoken: '[따뜨타다]', nepaliPron: 'त्तात्तुथादा', meaningEn: 'Warm', meaningNp: 'न्यानो हुनु', rule: '격음화 (Aspiration)' },
  { id: 40, written: '같이', spoken: '[가치]', nepaliPron: 'खाछी', meaningEn: 'Together', meaningNp: 'सँगै', rule: '구개음화 (Palatalization)' },
  { id: 41, written: '굳이', spoken: '[구지]', nepaliPron: 'खुजी', meaningEn: 'Intentionally', meaningNp: 'खासगरी', rule: '구개음화 (Palatalization)' },
  { id: 42, written: '닫히다', spoken: '[다치다]', nepaliPron: 'थाछिदा', meaningEn: 'Be closed', meaningNp: 'बन्द हुनु', rule: '구개음화 (Palatalization)' },
  { id: 43, written: '읽다', spoken: '[익따]', nepaliPron: 'इक्ता', meaningEn: 'Read', meaningNp: 'पढ्नु', rule: '겹받침 (ㄺ→ㄱ)' },
  { id: 44, written: '읽고', spoken: '[일꼬]', nepaliPron: 'इल्क्को', meaningEn: 'Read and', meaningNp: 'पढेर', rule: 'ㄺ+ㄱ 예외 (Exception)' },
  { id: 45, written: '밟다', spoken: '[밥따]', nepaliPron: 'फाप्ता', meaningEn: 'Step on', meaningNp: 'टेक्नु', rule: 'ㄼ 예외 (Exception)' },
  { id: 46, written: '여덟', spoken: '[여덜]', nepaliPron: 'यदल्', meaningEn: 'Eight', meaningNp: 'आठ', rule: '겹받침 (ㄼ→ㄹ)' },
  { id: 47, written: '의사', spoken: '[의사]', nepaliPron: 'उइसा', meaningEn: 'Doctor', meaningNp: 'डाक्टर', rule: '의 उच्चारण (सुरुमा)' },
  { id: 48, written: '희망', spoken: '[히망]', nepaliPron: 'हिमाङ्', meaningEn: 'Hope', meaningNp: 'आशा', rule: '의 उच्चारण (व्यञ्जनसँग)' },
  { id: 49, written: '나뭇잎', spoken: '[나문닙]', nepaliPron: 'नामुन्निप्', meaningEn: 'Leaf', meaningNp: 'रूखको पात', rule: '사이시옷 + ㄴ첨가' },
  { id: 50, written: '꽃이', spoken: '[꼬치]', nepaliPron: 'क्कोछी', meaningEn: 'Flower (subj.)', meaningNp: 'फूल', rule: '연음 (Linking)' },
];

export interface PronunciationQuizItem {
  id: number;
  word: string;
  meaningNp: string;
  questionNp: string;
  options: string[];
  correctIndex: number;
  explanationNp: string;
}

export const PRONUNCIATION_QUIZ_10: PronunciationQuizItem[] = [
  {
    id: 1,
    word: '부엌',
    meaningNp: 'भान्सा',
    questionNp: '"부엌" (भान्सा) को सही उच्चारण के हुन्छ?',
    options: ['[부어]', '[부억]', '[부엍]', '[부업]'],
    correctIndex: 1,
    explanationNp: 'सिंगल फाच्छिम नियम अनुसार ㄱ, ㄲ, ㅋ तल आउँदा [ㄱ] (क्) उच्चारण हुन्छ, त्यसैले 부엌 → [부억]।',
  },
  {
    id: 2,
    word: '없어요',
    meaningNp: 'छैन',
    questionNp: '"없어요" (छैन) लाई बोल्दा कसरी उच्चारण गरिन्छ?',
    options: ['[어써요]', '[업어요]', '[업써요]', '[어뻐요]'],
    correctIndex: 2,
    explanationNp: 'डबल फाच्छिम ㅄ पछि स्वर वर्ण ㅇ आउँदा ㅂ तल रहन्छ र ㅅ माथि सरेर दोब्बर ㅆ बन्छ → [업써요]।',
  },
  {
    id: 3,
    word: '읽고',
    meaningNp: 'पढेर',
    questionNp: '"읽고" (पढेर) को अपवाद नियम अनुसार सही उच्चारण कुन हो?',
    options: ['[익꼬]', '[일꼬]', '[익고]', '[일고]'],
    correctIndex: 1,
    explanationNp: 'सामान्यतया ㄺ मा ㄱ बोलिए पनि पछाडि "ㄱ" नै ठोक्किँदा ㄹ उच्चारण हुन्छ र पछाडिको ㄱ दोब्बर ㄲ बन्छ → [일꼬]।',
  },
  {
    id: 4,
    word: '밟다',
    meaningNp: 'टेक्नु',
    questionNp: '"밟다" (टेक्नु) को उच्चारण के हुन्छ?',
    options: ['[발따]', '[밥따]', '[발다]', '[밥다]'],
    correctIndex: 1,
    explanationNp: '밟다 अपवाद शब्द हो—यसमा ㄼ फाच्छिम भए पनि ㅂ उच्चारण हुन्छ र ㄷ दोब्बर ㄸ बन्छ → [밥따]।',
  },
  {
    id: 5,
    word: '국밥',
    meaningNp: 'झोल र भात',
    questionNp: 'कठोर ध्वनि नियम (경음화) अनुसार "국밥" को उच्चारण के हुन्छ?',
    options: ['[국밥]', '[궁밥]', '[국빱]', '[구빱]'],
    correctIndex: 2,
    explanationNp: 'ㄱ फाच्छिम पछि ㅂ आउँदा पछाडिको ㅂ कठोर भई ㅃ बन्छ → [국빱]।',
  },
  {
    id: 6,
    word: '작년',
    meaningNp: 'गएको वर्ष',
    questionNp: 'नासिकीकरण नियम (비음화) अनुसार "작년" को उच्चारण के हुन्छ?',
    options: ['[작년]', '[장년]', '[잔년]', '[장련]'],
    correctIndex: 1,
    explanationNp: 'ㄱ फाच्छिम पछि ㄴ ठोक्किँदा ㄱ को उच्चारण ㅇ मा बदलिन्छ → [장년]।',
  },
  {
    id: 7,
    word: '생산량',
    meaningNp: 'उत्पादन मात्रा',
    questionNp: 'अपवाद नियम अनुसार "생산량" को उच्चारण के हुन्छ?',
    options: ['[생살량]', '[생산냥]', '[생상냥]', '[생산량]'],
    correctIndex: 1,
    explanationNp: 'संयुक्त शब्द "생산량" मा ㄴ+ㄹ ठोक्किँदा ㄹ नै ㄴ मा बदलिन्छ → [생산냥]।',
  },
  {
    id: 8,
    word: '국립',
    meaningNp: 'राष्ट्रिय',
    questionNp: '"국립" को सही उच्चारण कुन हो?',
    options: ['[국립]', '[국닙]', '[궁립]', '[궁닙]'],
    correctIndex: 3,
    explanationNp: 'ㄱ + ㄹ ठोक्किँदा ㄱ→ㅇ र ㄹ→ㄴ दुवैमा परिवर्तन हुन्छ → [궁닙]।',
  },
  {
    id: 9,
    word: '같이',
    meaningNp: 'सँगै',
    questionNp: 'गुगैउम्ह्वा (구개음화) नियम अनुसार "같이" को उच्चारण के हुन्छ?',
    options: ['[가티]', '[가치]', '[가지]', '[갓이]'],
    correctIndex: 1,
    explanationNp: 'ㅌ फाच्छिमको लगत्तै पछाडि "이" आएमा ㅌ को उच्चारण ㅊ बन्छ → [가치]।',
  },
  {
    id: 10,
    word: '우리들의',
    meaningNp: 'हाम्रो / हामीहरूको',
    questionNp: 'सम्बन्धकारक "को" अर्थ दिँदा "우리들의" मा अन्त्यको "의" कसरी उच्चारण हुन्छ?',
    options: ['[우리들의]', '[우리드리]', '[우리드레]', '[우리드으]'],
    correctIndex: 2,
    explanationNp: 'सम्बन्धकारक (को) को रूपमा प्रयोग भएको "의" को उच्चारण [에] हुन्छ → [우리드레]।',
  },
];

// ────────────────────────────────────────────────────────────
// MULTI-CLASSIFIED VOCABULARY (BASIC & TOPIK I)
// ────────────────────────────────────────────────────────────
export type VocabPOS = 'NOUN' | 'VERB' | 'ADJECTIVE' | 'PRONOUN' | 'ADVERB';

export type NounSubCategory =
  | 'PLACES'
  | 'FRUITS_VEG'
  | 'FOOD_DRINK'
  | 'OBJECTS'
  | 'PEOPLE_FAMILY'
  | 'BODY_HEALTH'
  | 'TIME_CALENDAR'
  | 'NATURE_WEATHER'
  | 'TRANSPORT_DIR'
  | 'NUMBERS_COUNTERS';

export interface ClassifiedVocabItem {
  id: string;
  word: string;
  romanization: string;
  meaning: string;
  meaningNepali: string;
  level: 'BASIC' | 'TOPIK1';
  pos: VocabPOS;
  nounCategory?: NounSubCategory;
  example?: string;
  exampleEn?: string;
  exampleNp?: string;
}

export const NOUN_SUBCATEGORIES: { id: NounSubCategory | 'ALL'; label: string; labelNp: string; emoji: string }[] = [
  { id: 'ALL', label: 'All Nouns', labelNp: 'सबै नाम', emoji: '📦' },
  { id: 'PLACES', label: 'Places', labelNp: 'स्थानहरू', emoji: '📍' },
  { id: 'FRUITS_VEG', label: 'Fruits & Vegetables', labelNp: 'फलफूल र तरकारी', emoji: '🍎' },
  { id: 'FOOD_DRINK', label: 'Food & Drinks', labelNp: 'खाना र पेय', emoji: '🍚' },
  { id: 'OBJECTS', label: 'Objects & Daily Items', labelNp: 'वस्तु र सामान', emoji: '🎒' },
  { id: 'PEOPLE_FAMILY', label: 'People & Family', labelNp: 'परिवार र मानिस', emoji: '👨‍👩‍👧' },
  { id: 'BODY_HEALTH', label: 'Body & Health', labelNp: 'शरीर र स्वास्थ्य', emoji: '🩺' },
  { id: 'TIME_CALENDAR', label: 'Time & Calendar', labelNp: 'समय र बार', emoji: '⏰' },
  { id: 'NATURE_WEATHER', label: 'Nature & Weather', labelNp: 'प्रकृति र मौसम', emoji: '🌤️' },
  { id: 'TRANSPORT_DIR', label: 'Transport & Directions', labelNp: 'यातायात र दिशा', emoji: '🚌' },
  { id: 'NUMBERS_COUNTERS', label: 'Numbers & Counters', labelNp: 'संख्या र एकाइ', emoji: '🔢' },
];

export const POS_CATEGORIES: { id: VocabPOS | 'ALL'; label: string; labelKr: string; labelNp: string; emoji: string }[] = [
  { id: 'ALL', label: 'All Words', labelKr: '전체', labelNp: 'सबै', emoji: '📚' },
  { id: 'NOUN', label: 'Nouns', labelKr: '명사', labelNp: 'नाम', emoji: '🏷️' },
  { id: 'VERB', label: 'Verbs', labelKr: '동사', labelNp: 'क्रिया', emoji: '🏃' },
  { id: 'ADJECTIVE', label: 'Adjectives', labelKr: '형용사', labelNp: 'विशेषण', emoji: '✨' },
  { id: 'PRONOUN', label: 'Pronouns', labelKr: '대명사', labelNp: 'सर्वनाम', emoji: '👤' },
  { id: 'ADVERB', label: 'Adverbs', labelKr: '부사', labelNp: 'क्रियाविशेषण', emoji: '⚡' },
];

export const CLASSIFIED_KOREAN_VOCAB: ClassifiedVocabItem[] = [
  // ── NOUNS: PLACES (장소) ──
  { id: 'np_1', word: '집', romanization: 'jip', meaning: 'House / Home', meaningNepali: 'घर', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '집에 가요.', exampleEn: 'I go home.', exampleNp: 'घर जान्छु।' },
  { id: 'np_2', word: '학교', romanization: 'hakgyo', meaning: 'School', meaningNepali: 'विद्यालय', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '학교에서 공부해요.', exampleEn: 'I study at school.', exampleNp: 'विद्यालयमा पढ्छु।' },
  { id: 'np_3', word: '회사', romanization: 'hoesa', meaning: 'Company / Office', meaningNepali: 'कम्पनी / कार्यालय', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '회사에 출근해요.', exampleEn: 'I go to work at the company.', exampleNp: 'कम्पनीमा काम गर्न जान्छु।' },
  { id: 'np_4', word: '병원', romanization: 'byeongwon', meaning: 'Hospital', meaningNepali: 'अस्पताल', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '아파서 병원에 가요.', exampleEn: 'I go to the hospital because I am sick.', exampleNp: 'बिरामी भएर अस्पताल जान्छु।' },
  { id: 'np_5', word: '약국', romanization: 'yakguk', meaning: 'Pharmacy', meaningNepali: 'औषधी पसल', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '약국에서 약을 사요.', exampleEn: 'I buy medicine at the pharmacy.', exampleNp: 'औषधी पसलमा औषधी किन्छु।' },
  { id: 'np_6', word: '식당', romanization: 'sikdang', meaning: 'Restaurant', meaningNepali: 'रेस्टुरेन्ट / भोजनालय', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES', example: '식당에서 밥을 먹어요.', exampleEn: 'I eat at a restaurant.', exampleNp: 'रेस्टुरेन्टमा भात खान्छु।' },
  { id: 'np_7', word: '은행', romanization: 'eunhaeng', meaning: 'Bank', meaningNepali: 'बैंक', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_8', word: '우체국', romanization: 'ucheguk', meaning: 'Post office', meaningNepali: 'हुलाक कार्यालय', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_9', word: '시장', romanization: 'sijang', meaning: 'Market', meaningNepali: 'बजार', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_10', word: '마트', romanization: 'mateu', meaning: 'Supermarket', meaningNepali: 'सुपरमार्केट', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_11', word: '편의점', romanization: 'pyeonuijeom', meaning: 'Convenience store', meaningNepali: 'सुविधा पसल (२४ घण्टे)', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_12', word: '도서관', romanization: 'doseogwan', meaning: 'Library', meaningNepali: 'पुस्तकालय', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_13', word: '공항', romanization: 'gonghang', meaning: 'Airport', meaningNepali: 'विमानस्थल', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_14', word: '역', romanization: 'yeok', meaning: 'Train / Subway station', meaningNepali: 'स्टेशन', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_15', word: '화장실', romanization: 'hwajangsil', meaning: 'Restroom / Toilet', meaningNepali: 'शौचालय', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_16', word: '공원', romanization: 'gongwon', meaning: 'Park', meaningNepali: 'पार्क / बगैँचा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_17', word: '카페', romanization: 'kape', meaning: 'Cafe', meaningNepali: 'क्याफे', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_18', word: '경찰서', romanization: 'gyeongchalseo', meaning: 'Police station', meaningNepali: 'प्रहरी चौकी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_19', word: '백화점', romanization: 'baekhwajeom', meaning: 'Department store', meaningNepali: 'डिपार्टमेन्ट स्टोर', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PLACES' },
  { id: 'np_20', word: '교실', romanization: 'gyosil', meaning: 'Classroom', meaningNepali: 'कक्षाकोठा', level: 'BASIC', pos: 'NOUN', nounCategory: 'PLACES' },

  // ── NOUNS: FRUITS & VEGETABLES (과일·채소) ──
  { id: 'nfv_1', word: '과일', romanization: 'gwail', meaning: 'Fruit', meaningNepali: 'फलफूल', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG', example: '과일이 맛있어요.', exampleEn: 'The fruit is delicious.', exampleNp: 'फलफूल मीठो छ।' },
  { id: 'nfv_2', word: '사과', romanization: 'sagwa', meaning: 'Apple', meaningNepali: 'स्याउ', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG', example: '사과 두 개 주세요.', exampleEn: 'Please give me two apples.', exampleNp: 'दुईवटा स्याउ दिनुहोस्।' },
  { id: 'nfv_3', word: '바나나', romanization: 'banana', meaning: 'Banana', meaningNepali: 'केरा', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_4', word: '배', romanization: 'bae', meaning: 'Pear', meaningNepali: 'नास्पाती', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_5', word: '수박', romanization: 'subak', meaning: 'Watermelon', meaningNepali: 'खरबुजा / तरबुजा', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_6', word: '포도', romanization: 'podo', meaning: 'Grape', meaningNepali: 'अंगुर', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_7', word: '딸기', romanization: 'ttalgi', meaning: 'Strawberry', meaningNepali: 'स्ट्रबेरी', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_8', word: '귤', romanization: 'gyul', meaning: 'Tangerine / Mandarin', meaningNepali: 'सुन्तला', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_9', word: '복숭아', romanization: 'boksunga', meaning: 'Peach', meaningNepali: 'आरु', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_10', word: '채소 / 야채', romanization: 'chaeso / yachae', meaning: 'Vegetables', meaningNepali: 'तरकारी / सागपात', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_11', word: '감자', romanization: 'gamja', meaning: 'Potato', meaningNepali: 'आलु', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_12', word: '고구마', romanization: 'goguma', meaning: 'Sweet potato', meaningNepali: 'सखरखण्ड', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_13', word: '양파', romanization: 'yangpa', meaning: 'Onion', meaningNepali: 'प्याज', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_14', word: '마늘', romanization: 'maneul', meaning: 'Garlic', meaningNepali: 'लसुन', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_15', word: '당근', romanization: 'danggeun', meaning: 'Carrot', meaningNepali: 'गाँजर', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_16', word: '오이', romanization: 'oi', meaning: 'Cucumber', meaningNepali: 'काँक्रो', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_17', word: '토마토', romanization: 'tomato', meaning: 'Tomato', meaningNepali: 'गोलभेडा', level: 'BASIC', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_18', word: '배추', romanization: 'baechu', meaning: 'Napa cabbage', meaningNepali: 'बन्दाकोबी (कोरियाली)', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_19', word: '고추', romanization: 'gochu', meaning: 'Chili pepper', meaningNepali: 'खुर्सानी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },
  { id: 'nfv_20', word: '버섯', romanization: 'beoseot', meaning: 'Mushroom', meaningNepali: 'च्याउ', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FRUITS_VEG' },

  // ── NOUNS: FOOD & DRINKS (음식·음료) ──
  { id: 'nfd_1', word: '밥', romanization: 'bap', meaning: 'Cooked rice / Meal', meaningNepali: 'भात / खाना', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK', example: '아침에 밥을 먹어요.', exampleEn: 'I eat rice in the morning.', exampleNp: 'बिहान भात खान्छु।' },
  { id: 'nfd_2', word: '물', romanization: 'mul', meaning: 'Water', meaningNepali: 'पानी', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_3', word: '빵', romanization: 'ppang', meaning: 'Bread', meaningNepali: 'पाउरोटी', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_4', word: '우유', romanization: 'uyu', meaning: 'Milk', meaningNepali: 'दूध', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_5', word: '커피', romanization: 'keopi', meaning: 'Coffee', meaningNepali: 'कफी', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_6', word: '차', romanization: 'cha', meaning: 'Tea', meaningNepali: 'चिया', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_7', word: '주스', romanization: 'juseu', meaning: 'Juice', meaningNepali: 'जुस', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_8', word: '고기', romanization: 'gogi', meaning: 'Meat', meaningNepali: 'मासु', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_9', word: '생선', romanization: 'saengseon', meaning: 'Fish', meaningNepali: 'माछा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_10', word: '계란 / 달걀', romanization: 'gyeran / dalgyal', meaning: 'Egg', meaningNepali: 'अण्डा', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_11', word: '김치', romanization: 'gimchi', meaning: 'Kimchi', meaningNepali: 'किम्ची (अचार)', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_12', word: '국', romanization: 'guk', meaning: 'Soup', meaningNepali: 'झोल / सुप', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_13', word: '라면', romanization: 'ramyeon', meaning: 'Instant noodles', meaningNepali: 'चाउचाउ', level: 'BASIC', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_14', word: '비빔밥', romanization: 'bibimbap', meaning: 'Bibimbap (Mixed rice)', meaningNepali: 'बिबिम्बाप', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_15', word: '소금', romanization: 'sogeum', meaning: 'Salt', meaningNepali: 'नुन', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },
  { id: 'nfd_16', word: '설탕', romanization: 'seoltang', meaning: 'Sugar', meaningNepali: 'चिनी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'FOOD_DRINK' },

  // ── NOUNS: OBJECTS & DAILY ITEMS (물건·사물) ──
  { id: 'nob_1', word: '책', romanization: 'chaek', meaning: 'Book', meaningNepali: 'किताब', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS', example: '한국어 책을 읽어요.', exampleEn: 'I read a Korean book.', exampleNp: 'कोरियाली किताब पढ्छु।' },
  { id: 'nob_2', word: '공책', romanization: 'gongchaek', meaning: 'Notebook', meaningNepali: 'कपी', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_3', word: '연필', romanization: 'yeonpil', meaning: 'Pencil', meaningNepali: 'सिसाकलम', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_4', word: '볼펜', romanization: 'bolpen', meaning: 'Ballpoint pen', meaningNepali: 'कलम', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_5', word: '지우개', romanization: 'jiugae', meaning: 'Eraser', meaningNepali: 'इरेजर / मेटाउने', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_6', word: '가방', romanization: 'gabang', meaning: 'Bag', meaningNepali: 'झोला', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_7', word: '시계', romanization: 'sigye', meaning: 'Clock / Watch', meaningNepali: 'घडी', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_8', word: '안경', romanization: 'angyeong', meaning: 'Glasses', meaningNepali: 'चश्मा', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_9', word: '우산', romanization: 'usan', meaning: 'Umbrella', meaningNepali: 'छाता', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_10', word: '휴대폰', romanization: 'hyudaepon', meaning: 'Mobile phone', meaningNepali: 'मोबाइल फोन', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_11', word: '컴퓨터', romanization: 'keompyuteo', meaning: 'Computer', meaningNepali: 'कम्प्युटर', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_12', word: '의자', romanization: 'uija', meaning: 'Chair', meaningNepali: 'कुर्सी', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_13', word: '책상', romanization: 'chaeksang', meaning: 'Desk', meaningNepali: 'डेस्क / टेबल', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_14', word: '열쇠', romanization: 'yeolsoe', meaning: 'Key', meaningNepali: 'साँचो', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_15', word: '지갑', romanization: 'jigap', meaning: 'Wallet', meaningNepali: 'पर्स / वालेट', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_16', word: '돈', romanization: 'don', meaning: 'Money', meaningNepali: 'पैसा', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_17', word: '옷', romanization: 'ot', meaning: 'Clothes', meaningNepali: 'कपडा', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_18', word: '신발', romanization: 'sinbal', meaning: 'Shoes', meaningNepali: 'जुत्ता', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_19', word: '모자', romanization: 'moja', meaning: 'Hat / Cap', meaningNepali: 'टोपी', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_20', word: '컵', romanization: 'keop', meaning: 'Cup', meaningNepali: 'कप / गिलास', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_21', word: '문', romanization: 'mun', meaning: 'Door', meaningNepali: 'ढोका', level: 'BASIC', pos: 'NOUN', nounCategory: 'OBJECTS' },
  { id: 'nob_22', word: '창문', romanization: 'changmun', meaning: 'Window', meaningNepali: 'झ्याल', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'OBJECTS' },

  // ── NOUNS: PEOPLE & FAMILY (가족·사람) ──
  { id: 'npf_1', word: '사람', romanization: 'saram', meaning: 'Person', meaningNepali: 'मानिस', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_2', word: '가족', romanization: 'gajok', meaning: 'Family', meaningNepali: 'परिवार', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_3', word: '아버지', romanization: 'abeoji', meaning: 'Father', meaningNepali: 'बुबा', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_4', word: '어머니', romanization: 'eomeoni', meaning: 'Mother', meaningNepali: 'आमा', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_5', word: '부모님', romanization: 'bumonim', meaning: 'Parents', meaningNepali: 'आमाबुबा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_6', word: '형 / 오빠', romanization: 'hyeong / oppa', meaning: 'Older brother', meaningNepali: 'दाजु', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_7', word: '누나 / 언니', romanization: 'nuna / eonni', meaning: 'Older sister', meaningNepali: 'दिदी', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_8', word: '동생', romanization: 'dongsaeng', meaning: 'Younger sibling', meaningNepali: 'भाइ / बहिनी', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_9', word: '친구', romanization: 'chingu', meaning: 'Friend', meaningNepali: 'साथी', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_10', word: '선생님', romanization: 'seonsaengnim', meaning: 'Teacher', meaningNepali: 'शिक्षक', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_11', word: '학생', romanization: 'haksaeng', meaning: 'Student', meaningNepali: 'विद्यार्थी', level: 'BASIC', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_12', word: '의사', romanization: 'uisa', meaning: 'Doctor', meaningNepali: 'डाक्टर', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_13', word: '회사원', romanization: 'hoesawon', meaning: 'Office worker', meaningNepali: 'कम्पनी कर्मचारी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_14', word: '할아버지', romanization: 'harabeoji', meaning: 'Grandfather', meaningNepali: 'हजुरबुबा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },
  { id: 'npf_15', word: '할머니', romanization: 'halmeoni', meaning: 'Grandmother', meaningNepali: 'हजुरआमा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'PEOPLE_FAMILY' },

  // ── NOUNS: BODY & HEALTH (신체·건강) ──
  { id: 'nbh_1', word: '몸', romanization: 'mom', meaning: 'Body', meaningNepali: 'शरीर', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_2', word: '머리', romanization: 'meori', meaning: 'Head / Hair', meaningNepali: 'टाउको / कपाल', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_3', word: '눈', romanization: 'nun', meaning: 'Eye', meaningNepali: 'आँखा', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_4', word: '코', romanization: 'ko', meaning: 'Nose', meaningNepali: 'नाक', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_5', word: '입', romanization: 'ip', meaning: 'Mouth', meaningNepali: 'मुख', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_6', word: '귀', romanization: 'gwi', meaning: 'Ear', meaningNepali: 'कान', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_7', word: '손', romanization: 'son', meaning: 'Hand', meaningNepali: 'हात', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_8', word: '발', romanization: 'bal', meaning: 'Foot', meaningNepali: 'पैताला / खुट्टा', level: 'BASIC', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_9', word: '배', romanization: 'bae', meaning: 'Stomach / Belly', meaningNepali: 'पेट', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_10', word: '감기', romanization: 'gamgi', meaning: 'Cold / Flu', meaningNepali: 'रुघाखोकी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },
  { id: 'nbh_11', word: '약', romanization: 'yak', meaning: 'Medicine', meaningNepali: 'औषधी', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'BODY_HEALTH' },

  // ── NOUNS: TIME & CALENDAR (시간·날짜) ──
  { id: 'ntc_1', word: '오늘', romanization: 'oneul', meaning: 'Today', meaningNepali: 'आज', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_2', word: '내일', romanization: 'naeil', meaning: 'Tomorrow', meaningNepali: 'भोलि', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_3', word: '어제', romanization: 'eoje', meaning: 'Yesterday', meaningNepali: 'हिजो', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_4', word: '아침', romanization: 'achim', meaning: 'Morning / Breakfast', meaningNepali: 'बिहान', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_5', word: '점심', romanization: 'jeomsim', meaning: 'Afternoon / Lunch', meaningNepali: 'दिउँसो', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_6', word: '저녁', romanization: 'jeonyeok', meaning: 'Evening / Dinner', meaningNepali: 'साँझ / बेलुका', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_7', word: '밤', romanization: 'bam', meaning: 'Night', meaningNepali: 'राति', level: 'BASIC', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_8', word: '주말', romanization: 'jumal', meaning: 'Weekend', meaningNepali: 'सप्ताहन्त (शनिबार-आइतबार)', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_9', word: '월요일', romanization: 'woryoil', meaning: 'Monday', meaningNepali: 'सोमबार', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_10', word: '일요일', romanization: 'iryoil', meaning: 'Sunday', meaningNepali: 'आइतबार', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },
  { id: 'ntc_11', word: '봄 / 여름 / 가을 / 겨울', romanization: 'bom / yeoreum / gaeul / gyeoul', meaning: 'Spring / Summer / Autumn / Winter', meaningNepali: 'वसन्त / गर्मी / शरद / जाडो', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TIME_CALENDAR' },

  // ── NOUNS: NATURE & WEATHER (자연·날씨) ──
  { id: 'nnw_1', word: '날씨', romanization: 'nalssi', meaning: 'Weather', meaningNepali: 'मौसम', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_2', word: '비', romanization: 'bi', meaning: 'Rain', meaningNepali: 'वर्षा / पानी', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_3', word: '눈', romanization: 'nun', meaning: 'Snow', meaningNepali: 'हिउँ', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_4', word: '바람', romanization: 'baram', meaning: 'Wind', meaningNepali: 'हावा', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_5', word: '하늘', romanization: 'haneul', meaning: 'Sky', meaningNepali: 'आकाश', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_6', word: '산', romanization: 'san', meaning: 'Mountain', meaningNepali: 'पहाड', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_7', word: '강', romanization: 'gang', meaning: 'River', meaningNepali: 'नदी', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_8', word: '바다', romanization: 'bada', meaning: 'Sea / Ocean', meaningNepali: 'समुद्र', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_9', word: '나무', romanization: 'namu', meaning: 'Tree', meaningNepali: 'रूख', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },
  { id: 'nnw_10', word: '꽃', romanization: 'kkot', meaning: 'Flower', meaningNepali: 'फूल', level: 'BASIC', pos: 'NOUN', nounCategory: 'NATURE_WEATHER' },

  // ── NOUNS: TRANSPORT & DIRECTIONS (교통·방향) ──
  { id: 'ntd_1', word: '버스', romanization: 'beoseu', meaning: 'Bus', meaningNepali: 'बस', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_2', word: '지하철', romanization: 'jihacheol', meaning: 'Subway', meaningNepali: 'सबवे / भूमिगत रेल', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_3', word: '택시', romanization: 'taeksi', meaning: 'Taxi', meaningNepali: 'ट्याक्सी', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_4', word: '기차', romanization: 'gicha', meaning: 'Train', meaningNepali: 'रेल', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_5', word: '비행기', romanization: 'bihaenggi', meaning: 'Airplane', meaningNepali: 'हवाईजहाज', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_6', word: '앞 / 뒤', romanization: 'ap / dwi', meaning: 'Front / Back', meaningNepali: 'अगाडि / पछाडि', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_7', word: '위 / 아래', romanization: 'wi / arae', meaning: 'Up / Down', meaningNepali: 'माथि / तल', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_8', word: '안 / 밖', romanization: 'an / bak', meaning: 'Inside / Outside', meaningNepali: 'भित्र / बाहिर', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_9', word: '오른쪽 / 왼쪽', romanization: 'oreunjjok / oenjjok', meaning: 'Right / Left', meaningNepali: 'दायाँ / बायाँ', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },
  { id: 'ntd_10', word: '길', romanization: 'gil', meaning: 'Road / Way', meaningNepali: 'बाटो', level: 'BASIC', pos: 'NOUN', nounCategory: 'TRANSPORT_DIR' },

  // ── NOUNS: NUMBERS & COUNTERS (숫자·단위) ──
  { id: 'nnc_1', word: '하나 / 둘 / 셋', romanization: 'hana / dul / set', meaning: '1 / 2 / 3 (Native)', meaningNepali: 'एक / दुई / तीन (नेटिभ)', level: 'BASIC', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_2', word: '넷 / 다섯 / 여섯', romanization: 'net / daseot / yeoseot', meaning: '4 / 5 / 6 (Native)', meaningNepali: 'चार / पाँच / छ (नेटिभ)', level: 'BASIC', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_3', word: '일곱 / 여덟 / 아홉 / 열', romanization: 'ilgop / yeodeol / ahop / yeol', meaning: '7 / 8 / 9 / 10 (Native)', meaningNepali: 'सात / आठ / नौ / दस (नेटिभ)', level: 'BASIC', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_4', word: '일 / 이 / 삼 / 사 / 오', romanization: 'il / i / sam / sa / o', meaning: '1 / 2 / 3 / 4 / 5 (Sino)', meaningNepali: 'एक / दुई / तीन / चार / पाँच (सिनो)', level: 'BASIC', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_5', word: '백 / 천 / 만', romanization: 'baek / cheon / man', meaning: '100 / 1,000 / 10,000', meaningNepali: 'सय / हजार / दस हजार', level: 'BASIC', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_6', word: '개', romanization: 'gae', meaning: 'Counter for objects', meaningNepali: 'वटा (वस्तु गन्ने)', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_7', word: '명', romanization: 'myeong', meaning: 'Counter for people', meaningNepali: 'जना (मान्छे गन्ने)', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },
  { id: 'nnc_8', word: '병 / 잔', romanization: 'byeong / jan', meaning: 'Bottle / Glass (cup)', meaningNepali: 'बोतल / गिलास', level: 'TOPIK1', pos: 'NOUN', nounCategory: 'NUMBERS_COUNTERS' },

  // ── VERBS (동사) ──
  { id: 'v_1', word: '가다', romanization: 'gada', meaning: 'To go', meaningNepali: 'जानु', level: 'BASIC', pos: 'VERB', example: '학교에 가요.', exampleEn: 'I go to school.', exampleNp: 'विद्यालय जान्छु।' },
  { id: 'v_2', word: '오다', romanization: 'oda', meaning: 'To come', meaningNepali: 'आउनु', level: 'BASIC', pos: 'VERB', example: '친구가 집에 와요.', exampleEn: 'My friend comes home.', exampleNp: 'साथी घर आउँछ।' },
  { id: 'v_3', word: '먹다', romanization: 'meokda', meaning: 'To eat', meaningNepali: 'खानु', level: 'BASIC', pos: 'VERB', example: '점심을 먹어요.', exampleEn: 'I eat lunch.', exampleNp: 'दिउँसोको खाना खान्छु।' },
  { id: 'v_4', word: '마시다', romanization: 'masida', meaning: 'To drink', meaningNepali: 'पिउनु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_5', word: '자다', romanization: 'jada', meaning: 'To sleep', meaningNepali: 'सुत्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_6', word: '일어나다', romanization: 'ireonada', meaning: 'To wake up / get up', meaningNepali: 'उठ्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_7', word: '보다', romanization: 'boda', meaning: 'To see / watch', meaningNepali: 'हेर्नु / देख्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_8', word: '듣다', romanization: 'deutda', meaning: 'To listen / hear', meaningNepali: 'सुन्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_9', word: '읽다', romanization: 'ikda', meaning: 'To read', meaningNepali: 'पढ्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_10', word: '쓰다', romanization: 'sseuda', meaning: 'To write / use', meaningNepali: 'लेख्नु / प्रयोग गर्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_11', word: '말하다', romanization: 'malhada', meaning: 'To speak / talk', meaningNepali: 'बोल्नु / भन्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_12', word: '공부하다', romanization: 'gongbuhada', meaning: 'To study', meaningNepali: 'अध्ययन गर्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_13', word: '일하다', romanization: 'ilhada', meaning: 'To work', meaningNepali: 'काम गर्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_14', word: '사다', romanization: 'sada', meaning: 'To buy', meaningNepali: 'किन्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_15', word: '주다', romanization: 'juda', meaning: 'To give', meaningNepali: 'दिनु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_16', word: '받다', romanization: 'batda', meaning: 'To receive', meaningNepali: 'पाउनु / लिनु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_17', word: '만나다', romanization: 'mannada', meaning: 'To meet', meaningNepali: 'भेट्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_18', word: '기다리다', romanization: 'gidarida', meaning: 'To wait', meaningNepali: 'पर्खनु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_19', word: '앉다', romanization: 'anda', meaning: 'To sit', meaningNepali: 'बस्नु', level: 'BASIC', pos: 'VERB' },
  { id: 'v_20', word: '걷다', romanization: 'geotda', meaning: 'To walk', meaningNepali: 'हिँड्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_21', word: '열다 / 닫다', romanization: 'yeolda / datda', meaning: 'To open / To close', meaningNepali: 'खोल्नु / बन्द गर्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_22', word: '씻다', romanization: 'ssitda', meaning: 'To wash', meaningNepali: 'धुनु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_23', word: '요리하다', romanization: 'yorihada', meaning: 'To cook', meaningNepali: 'खाना पकाउनु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_24', word: '운동하다', romanization: 'undonghada', meaning: 'To exercise', meaningNepali: 'व्यायाम गर्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_25', word: '쉬다', romanization: 'swida', meaning: 'To rest', meaningNepali: 'आराम गर्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_26', word: '좋아하다', romanization: 'joahada', meaning: 'To like', meaningNepali: 'मन पराउनु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_27', word: '배우다', romanization: 'baeuda', meaning: 'To learn', meaningNepali: 'सिक्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_28', word: '타다', romanization: 'tada', meaning: 'To ride (bus/subway)', meaningNepali: 'चढ्नु (गाडी)', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_29', word: '전화하다', romanization: 'jeonhwahada', meaning: 'To call (phone)', meaningNepali: 'फोन गर्नु', level: 'TOPIK1', pos: 'VERB' },
  { id: 'v_30', word: '알다 / 모르다', romanization: 'alda / moreuda', meaning: 'To know / Not know', meaningNepali: 'थाहा हुनु / नहुनु', level: 'TOPIK1', pos: 'VERB' },

  // ── ADJECTIVES (형용사) ──
  { id: 'a_1', word: '크다', romanization: 'keuda', meaning: 'To be big', meaningNepali: 'ठूलो हुनु', level: 'BASIC', pos: 'ADJECTIVE', example: '집이 커요.', exampleEn: 'The house is big.', exampleNp: 'घर ठूलो छ।' },
  { id: 'a_2', word: '작다', romanization: 'jakda', meaning: 'To be small', meaningNepali: 'सानो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_3', word: '많다', romanization: 'manta', meaning: 'To be many / a lot', meaningNepali: 'धेरै हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_4', word: '적다', romanization: 'jeokda', meaning: 'To be few / little', meaningNepali: 'कम हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_5', word: '좋다', romanization: 'jota', meaning: 'To be good', meaningNepali: 'राम्रो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_6', word: '나쁘다', romanization: 'nappeuda', meaning: 'To be bad', meaningNepali: 'नराम्रो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_7', word: '비싸다', romanization: 'bissada', meaning: 'To be expensive', meaningNepali: 'महँगो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_8', word: '싸다', romanization: 'ssada', meaning: 'To be cheap', meaningNepali: 'सस्तो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_9', word: '덥다', romanization: 'deopda', meaning: 'To be hot (weather)', meaningNepali: 'गर्मी हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_10', word: '춥다', romanization: 'chupda', meaning: 'To be cold (weather)', meaningNepali: 'जाडो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_11', word: '따뜻하다', romanization: 'ttatteuthada', meaning: 'To be warm', meaningNepali: 'न्यानो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_12', word: '시원하다', romanization: 'siwonhada', meaning: 'To be cool / refreshing', meaningNepali: 'शीतल हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_13', word: '맛있다', romanization: 'masitda', meaning: 'To be delicious', meaningNepali: 'मीठो हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_14', word: '맛없다', romanization: 'madeopda', meaning: 'To be tasteless', meaningNepali: 'मीठो नहुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_15', word: '예쁘다', romanization: 'yeppeuda', meaning: 'To be pretty', meaningNepali: 'सुन्दर हुनु', level: 'BASIC', pos: 'ADJECTIVE' },
  { id: 'a_16', word: '재미있다', romanization: 'jaemiitda', meaning: 'To be fun / interesting', meaningNepali: 'रमाइलो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_17', word: '어렵다', romanization: 'eoryeopda', meaning: 'To be difficult', meaningNepali: 'गाह्रो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_18', word: '쉽다', romanization: 'swipda', meaning: 'To be easy', meaningNepali: 'सजिलो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_19', word: '바쁘다', romanization: 'bappeuda', meaning: 'To be busy', meaningNepali: 'व्यस्त हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_20', word: '피곤하다', romanization: 'pigonhada', meaning: 'To be tired', meaningNepali: 'थकित हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_21', word: '아프다', romanization: 'apeuda', meaning: 'To be sick / painful', meaningNepali: 'दुख्नु / बिरामी हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_22', word: '깨끗하다', romanization: 'kkaekkeuthada', meaning: 'To be clean', meaningNepali: 'सफा हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_23', word: '빠르다 / 느리다', romanization: 'ppareuda / neurida', meaning: 'Fast / Slow', meaningNepali: 'छिटो / ढिलो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },
  { id: 'a_24', word: '높다 / 낮다', romanization: 'nopda / natda', meaning: 'High / Low', meaningNepali: 'अग्लो / होचो हुनु', level: 'TOPIK1', pos: 'ADJECTIVE' },

  // ── PRONOUNS (대명사) ──
  { id: 'p_1', word: '저', romanization: 'jeo', meaning: 'I / Me (polite)', meaningNepali: 'म (विनम्र)', level: 'BASIC', pos: 'PRONOUN', example: '저는 학생이에요.', exampleEn: 'I am a student.', exampleNp: 'म विद्यार्थी हुँ।' },
  { id: 'p_2', word: '나', romanization: 'na', meaning: 'I / Me (casual)', meaningNepali: 'म (सामान्य)', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_3', word: '너', romanization: 'neo', meaning: 'You (casual)', meaningNepali: 'तिमी / तँ', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_4', word: '우리 / 저희', romanization: 'uri / jeohui', meaning: 'We / Us', meaningNepali: 'हामी', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_5', word: '이것', romanization: 'igeot', meaning: 'This thing', meaningNepali: 'यो (वस्तु)', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_6', word: '그것', romanization: 'geugeot', meaning: 'That thing (near listener)', meaningNepali: 'त्यो (वस्तु)', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_7', word: '저것', romanization: 'jeogeot', meaning: 'That thing (over there)', meaningNepali: 'ऊ त्यो (टाढाको वस्तु)', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_8', word: '여기', romanization: 'yeogi', meaning: 'Here', meaningNepali: 'यहाँ', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_9', word: '거기', romanization: 'geogi', meaning: 'There', meaningNepali: 'त्यहाँ', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_10', word: '저기', romanization: 'jeogi', meaning: 'Over there', meaningNepali: 'उता / त्यहाँ टाढा', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_11', word: '누구', romanization: 'nugu', meaning: 'Who', meaningNepali: 'को', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_12', word: '무엇 / 뭐', romanization: 'mueot / mwo', meaning: 'What', meaningNepali: 'के', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_13', word: '어디', romanization: 'eodi', meaning: 'Where', meaningNepali: 'कहाँ', level: 'BASIC', pos: 'PRONOUN' },
  { id: 'p_14', word: '언제', romanization: 'eonje', meaning: 'When', meaningNepali: 'कहिले', level: 'TOPIK1', pos: 'PRONOUN' },
  { id: 'p_15', word: '얼마', romanization: 'eolma', meaning: 'How much', meaningNepali: 'कति (मूल्य)', level: 'TOPIK1', pos: 'PRONOUN' },

  // ── ADVERBS (부사) ──
  { id: 'adv_1', word: '아주 / 매우', romanization: 'aju / maeu', meaning: 'Very', meaningNepali: 'धेरै / अत्यन्त', level: 'BASIC', pos: 'ADVERB', example: '한국어가 아주 재미있어요.', exampleEn: 'Korean is very interesting.', exampleNp: 'कोरियाली भाषा धेरै रमाइलो छ।' },
  { id: 'adv_2', word: '너무', romanization: 'neomu', meaning: 'Too / So much', meaningNepali: 'ज्यादै / असाध्यै', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_3', word: '정말 / 진짜', romanization: 'jeongmal / jinjja', meaning: 'Really / Truly', meaningNepali: 'साँच्चै', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_4', word: '많이', romanization: 'mani', meaning: 'A lot / Many', meaningNepali: 'धेरै', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_5', word: '조금', romanization: 'jogeum', meaning: 'A little', meaningNepali: 'अलिकति', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_6', word: '빨리', romanization: 'ppalli', meaning: 'Quickly / Fast', meaningNepali: 'छिटो', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_7', word: '천천히', romanization: 'cheoncheonhi', meaning: 'Slowly', meaningNepali: 'बिस्तारै', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_8', word: '자주', romanization: 'jaju', meaning: 'Often', meaningNepali: 'प्रायः / धेरैजसो', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_9', word: '가끔', romanization: 'gakkeum', meaning: 'Sometimes', meaningNepali: 'कहिलेकाहीँ', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_10', word: '항상 / 늘', romanization: 'hangsang / neul', meaning: 'Always', meaningNepali: 'सधैँ', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_11', word: '보통', romanization: 'botong', meaning: 'Usually', meaningNepali: 'सामान्यतया', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_12', word: '잘', romanization: 'jal', meaning: 'Well', meaningNepali: 'राम्ररी', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_13', word: '안', romanization: 'an', meaning: 'Not (negation)', meaningNepali: 'होइन / न-', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_14', word: '못', romanization: 'mot', meaning: 'Cannot', meaningNepali: 'सक्दिनँ (असमर्थ)', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_15', word: '지금', romanization: 'jigeum', meaning: 'Now', meaningNepali: 'अहिले', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_16', word: '벌써 / 이미', romanization: 'beolsseo / imi', meaning: 'Already', meaningNepali: 'पहिले नै / भइसक्यो', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_17', word: '아직', romanization: 'ajik', meaning: 'Still / Not yet', meaningNepali: 'अझै / बाँकी नै', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_18', word: '같이 / 함께', romanization: 'gachi / hamkke', meaning: 'Together', meaningNepali: 'सँगै', level: 'BASIC', pos: 'ADVERB' },
  { id: 'adv_19', word: '혼자', romanization: 'honja', meaning: 'Alone', meaningNepali: 'एक्लै', level: 'TOPIK1', pos: 'ADVERB' },
  { id: 'adv_20', word: '다시', romanization: 'dasi', meaning: 'Again', meaningNepali: 'फेरि', level: 'TOPIK1', pos: 'ADVERB' },
];

// ────────────────────────────────────────────────────────────
// CLASSIFIED GRAMMAR: NOUN GRAMMAR vs VERB/ADJECTIVE GRAMMAR
// ────────────────────────────────────────────────────────────
export type GrammarGroup = 'NOUN_GRAMMAR' | 'VERB_ADJ_GRAMMAR';

export interface ClassifiedGrammarItem {
  id: string;
  title: string;
  pattern: string;
  group: GrammarGroup;
  level: 'BASIC' | 'TOPIK1';
  meaningEn: string;
  meaningNp: string;
  ruleNoteNp: string;
  examples: {
    korean: string;
    romanization: string;
    english: string;
    nepali: string;
  }[];
}

export const CLASSIFIED_KOREAN_GRAMMAR: ClassifiedGrammarItem[] = [
  // ── NOUN GRAMMARS (명사 문법) ──
  {
    id: 'ng_1',
    title: 'N + 입니다 / 입니까?',
    pattern: '명사 + 입니다 / 입니까?',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Formal "am / is / are" (statement & question)',
    meaningNp: 'औपचारिक परिचय — "हो / हुँ / हुनुहुन्छ?"',
    ruleNoteNp: 'फाच्छिम भए पनि नभए पनि नाम पछाडि सिधै 입니다 (कथन) र 입니까? (प्रश्न) जोडिन्छ।',
    examples: [
      { korean: '저는 네팔 사람입니다.', romanization: 'Jeoneun Nepal saramimnida.', english: 'I am a Nepali person.', nepali: 'म नेपाली नागरिक हुँ।' },
      { korean: '학생입니까?', romanization: 'Haksaengimnikka?', english: 'Are you a student?', nepali: 'के तपाईं विद्यार्थी हुनुहुन्छ?' },
    ],
  },
  {
    id: 'ng_2',
    title: 'N + 이에요 / 예요',
    pattern: '받침 O + 이에요 / 받침 X + 예요',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Polite everyday "am / is / are"',
    meaningNp: 'दैनिक विनम्र — "हो / हुँ"',
    ruleNoteNp: 'नामको अन्तिम अक्षरमा फाच्छिम भए -이에요 र फाच्छिम नभए -예요 जोडिन्छ।',
    examples: [
      { korean: '이것은 책이에요.', romanization: 'Igeoseun chaegieyo.', english: 'This is a book.', nepali: 'यो किताब हो।' },
      { korean: '저는 의사예요.', romanization: 'Jeoneun uisayeyo.', english: 'I am a doctor.', nepali: 'म डाक्टर हुँ।' },
    ],
  },
  {
    id: 'ng_3',
    title: 'N + 이/가 아니에요',
    pattern: '받침 O + 이 아니에요 / 받침 X + 가 아니에요',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Noun negation ("is not / am not")',
    meaningNp: 'नकार — "होइन / होइनँ"',
    ruleNoteNp: 'कुनै नाम "होइन" भन्न फाच्छिम भए 이 아니에요 र नभए 가 아니에요 प्रयोग हुन्छ।',
    examples: [
      { korean: '저는 선생님이 아니에요.', romanization: 'Jeoneun seonsaengnimi anieyo.', english: 'I am not a teacher.', nepali: 'म शिक्षक होइनँ।' },
      { korean: '사과가 아니에요.', romanization: 'Sagwaga anieyo.', english: 'It is not an apple.', nepali: 'यो स्याउ होइन।' },
    ],
  },
  {
    id: 'ng_4',
    title: 'N + 은 / 는 (Topic Marker)',
    pattern: '받침 O + 은 / 받침 X + 는',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Marks the topic / contrast ("as for...")',
    meaningNp: 'विषय चिह्न — "चाहिँ"',
    ruleNoteNp: 'वाक्यको मुख्य विषय वा तुलना देखाउन फाच्छिम भए 은 र नभए 는 जोडिन्छ।',
    examples: [
      { korean: '오늘은 날씨가 좋아요.', romanization: 'Oneureun nalssiga joayo.', english: 'Today, the weather is good.', nepali: 'आज चाहिँ मौसम राम्रो छ।' },
      { korean: '저는 커피는 안 마셔요.', romanization: 'Jeoneun keopineun an masyeoyo.', english: 'As for coffee, I do not drink it.', nepali: 'म कफी चाहिँ पिउँदिनँ।' },
    ],
  },
  {
    id: 'ng_5',
    title: 'N + 이 / 가 (Subject Marker)',
    pattern: '받침 O + 이 / 받침 X + 가',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Marks the grammatical subject',
    meaningNp: 'कर्ता चिह्न — "ले / (कर्ता)"',
    ruleNoteNp: 'वाक्यमा काम गर्ने कर्ता वा नयाँ कुरा बताउन फाच्छिम भए 이 र नभए 가 जोडिन्छ।',
    examples: [
      { korean: '비가 와요.', romanization: 'Biga wayo.', english: 'It is raining.', nepali: 'पानी पर्दैछ।' },
      { korean: '가방이 무거워요.', romanization: 'Gabangi mugeowoyo.', english: 'The bag is heavy.', nepali: 'झोला गह्रौँ छ।' },
    ],
  },
  {
    id: 'ng_6',
    title: 'N + 을 / 를 (Object Marker)',
    pattern: '받침 O + 을 / 받침 X + 를',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Marks the direct object of a verb',
    meaningNp: 'कर्म चिह्न — "लाई"',
    ruleNoteNp: 'क्रियाको असर पर्ने वस्तु जनाउन फाच्छिम भए 을 र नभए 를 जोडिन्छ।',
    examples: [
      { korean: '밥을 먹어요.', romanization: 'Babeul meogeoyo.', english: 'I eat rice.', nepali: 'म भात खान्छु।' },
      { korean: '우유를 마셔요.', romanization: 'Uyureul masyeoyo.', english: 'I drink milk.', nepali: 'म दूध पिउँछु।' },
    ],
  },
  {
    id: 'ng_7',
    title: 'N + 에 (Place / Time)',
    pattern: '장소/시간 + 에',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'In / At / To (static location, destination, or time)',
    meaningNp: 'स्थान/समय — "मा / तर्फ"',
    ruleNoteNp: 'कुनै ठाउँमा हुनु (있어요), जानु/आउनु (가요/와요) र निश्चित समय जनाउन 에 लाग्छ।',
    examples: [
      { korean: '학교에 가요.', romanization: 'Hakgyoe gayo.', english: 'I go to school.', nepali: 'म विद्यालय जान्छु।' },
      { korean: '7시에 일어나요.', romanization: 'Ilgopsie ireonayo.', english: 'I wake up at 7 o’clock.', nepali: '७ बजे उठ्छु।' },
    ],
  },
  {
    id: 'ng_8',
    title: 'N + 에서 (Action Place / From)',
    pattern: '장소 + 에서',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'At (where an action happens) / From (origin)',
    meaningNp: 'कार्य स्थान — "मा / बाट"',
    ruleNoteNp: 'कुनै ठाउँमा काम गरिरहेको छ भने 에서 र कुनै ठाउँबाट आएको बुझाउन पनि 에서 लाग्छ।',
    examples: [
      { korean: '도서관에서 공부해요.', romanization: 'Doseogwaneseo gongbuhaeyo.', english: 'I study at the library.', nepali: 'पुस्तकालयमा पढ्छु।' },
      { korean: '네팔에서 왔어요.', romanization: 'Nepaleseo wasseoyo.', english: 'I came from Nepal.', nepali: 'म नेपालबाट आएको हुँ।' },
    ],
  },
  {
    id: 'ng_9',
    title: 'N + 도 (Also / Too)',
    pattern: '명사 + 도',
    group: 'NOUN_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Also / Too / Even',
    meaningNp: '"पनि"',
    ruleNoteNp: 'अर्को कुरा पनि समावेश गर्दा 은/는/이/가/을/를 हटाएर 도 जोडिन्छ।',
    examples: [
      { korean: '저도 학생이에요.', romanization: 'Jeodo haksaengieyo.', english: 'I am a student too.', nepali: 'म पनि विद्यार्थी हुँ।' },
      { korean: '사과도 주세요.', romanization: 'Sagwado juseyo.', english: 'Please give me apples too.', nepali: 'स्याउ पनि दिनुहोस्।' },
    ],
  },
  {
    id: 'ng_10',
    title: 'N + 만 (Only)',
    pattern: '명사 + 만',
    group: 'NOUN_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Only / Just',
    meaningNp: '"मात्र / मात्रै"',
    ruleNoteNp: 'एउटा मात्र वस्तु वा कुरा सीमित गर्दा नाम पछि 만 जोडिन्छ।',
    examples: [
      { korean: '물만 마셔요.', romanization: 'Mulman masyeoyo.', english: 'I drink only water.', nepali: 'म पानी मात्र पिउँछु।' },
    ],
  },
  {
    id: 'ng_11',
    title: 'N + 와/과, 하고, (이)랑',
    pattern: 'N + 와/과 (लेखाइ) • 하고 / (이)랑 (बोलाइ)',
    group: 'NOUN_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'And / With',
    meaningNp: '"र / सँग"',
    ruleNoteNp: 'दुई नाम जोड्न वा कसैसँग काम गर्दा प्रयोग हुन्छ।',
    examples: [
      { korean: '사과하고 바나나를 샀어요.', romanization: 'Sagwahago bananareul sasseoyo.', english: 'I bought apples and bananas.', nepali: 'स्याउ र केरा किनेँ।' },
      { korean: '친구하고 같이 가요.', romanization: 'Chinguhago gachi gayo.', english: 'I go together with my friend.', nepali: 'साथीसँग सँगै जान्छु।' },
    ],
  },
  {
    id: 'ng_12',
    title: 'N + (으)로 (Means / Direction)',
    pattern: '받침 O + 으로 / 받침 X वा ㄹ + 로',
    group: 'NOUN_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'By (transport/tool) / Toward (direction)',
    meaningNp: '"द्वारा / बाट / तर्फ"',
    ruleNoteNp: 'यातायातको साधन, औजार वा दिशा जनाउन प्रयोग गरिन्छ। (ㄹ फाच्छिम भए 로 मात्र लाग्छ)।',
    examples: [
      { korean: '버스로 가요.', romanization: 'Beoseuro gayo.', english: 'I go by bus.', nepali: 'बसमा (बसद्वारा) जान्छु।' },
      { korean: '오른쪽으로 가세요.', romanization: 'Oreunjjogeuro gaseyo.', english: 'Please go to the right.', nepali: 'दायाँतिर जानुहोस्।' },
    ],
  },
  {
    id: 'ng_13',
    title: 'N + 부터 ~ N + 까지',
    pattern: '시간 + 부터 ~ 시간 + 까지',
    group: 'NOUN_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'From (start time) to (end time)',
    meaningNp: '"देखि ~ सम्म"',
    ruleNoteNp: 'समयको सुरुवात देखि अन्त्यसम्मको अवधि जनाउन प्रयोग हुन्छ।',
    examples: [
      { korean: '아홉 시부터 다섯 시까지 일해요.', romanization: 'Ahop sibuteo daseot sikkaji ilhaeyo.', english: 'I work from 9 to 5.', nepali: '९ बजेदेखि ५ बजेसम्म काम गर्छु।' },
    ],
  },
  {
    id: 'ng_14',
    title: 'N + 보다 (Comparison)',
    pattern: 'N₁ + 이/가 N₂ + 보다 + 형용사',
    group: 'NOUN_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'More than ...',
    meaningNp: 'तुलना — "भन्दा"',
    ruleNoteNp: 'दुई वस्तु वा ठाउँको तुलना गर्दा जससँग तुलना गरिन्छ त्यसमा 보다 जोडिन्छ।',
    examples: [
      { korean: '비행기가 기차보다 빨라요.', romanization: 'Bihaenggiga gichaboda ppallayo.', english: 'An airplane is faster than a train.', nepali: 'हवाईजहाज रेलभन्दा छिटो छ।' },
    ],
  },

  // ── VERB & ADJECTIVE GRAMMARS (동사·형용사 문법) ──
  {
    id: 'vg_1',
    title: 'V/A + -아요 / -어요 / -해요 (Present)',
    pattern: 'ㅏ,ㅗ + 아요 / अरू स्वर + 어요 / 하다 → 해요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Polite present tense',
    meaningNp: 'वर्तमान काल — "गर्छु / छ"',
    ruleNoteNp: 'धातु (Stem) को अन्तिम स्वर ㅏ वा ㅗ भए 아요, अरू स्वर भए 어요 र 하다 भए 해요 बन्छ।',
    examples: [
      { korean: '매일 한국어를 공부해요.', romanization: 'Maeil hangugeoreul gongbuhaeyo.', english: 'I study Korean every day.', nepali: 'म हरेक दिन कोरियाली भाषा पढ्छु।' },
      { korean: '날씨가 좋아요.', romanization: 'Nalssiga joayo.', english: 'The weather is good.', nepali: 'मौसम राम्रो छ।' },
    ],
  },
  {
    id: 'vg_2',
    title: 'V/A + -았어요 / -었어요 / -했어요 (Past)',
    pattern: 'ㅏ,ㅗ + 았어요 / अरू + 었어요 / 하다 → 했어요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Polite past tense',
    meaningNp: 'भूतकाल — "गरेँ / थियो"',
    ruleNoteNp: 'बितेको काम वा अवस्था बताउन धातुमा 았어요 / 었어요 / 했어요 जोडिन्छ।',
    examples: [
      { korean: '어제 영화를 봤어요.', romanization: 'Eoje yeonghwareul bwasseoyo.', english: 'I watched a movie yesterday.', nepali: 'हिजो फिल्म हेरेँ।' },
      { korean: '집에서 쉬었어요.', romanization: 'Jibeseo swieosseoyo.', english: 'I rested at home.', nepali: 'घरमा आराम गरेँ।' },
    ],
  },
  {
    id: 'vg_3',
    title: 'V + -(으)ㄹ 거예요 (Future)',
    pattern: '받침 O + 을 거예요 / 받침 X वा ㄹ + ㄹ 거예요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Will / Going to (future plan)',
    meaningNp: 'भविष्यत् काल — "... गर्नेछु"',
    ruleNoteNp: 'भविष्यको योजना वा अनुमान बताउन प्रयोग गरिन्छ।',
    examples: [
      { korean: '내일 시장에 갈 거예요.', romanization: 'Naeil sijange gal geoyeyo.', english: 'I will go to the market tomorrow.', nepali: 'म भोलि बजार जानेछु।' },
      { korean: '주말에 책을 읽을 거예요.', romanization: 'Jumare chaegeul ilgeul geoyeyo.', english: 'I will read a book on the weekend.', nepali: 'सप्ताहन्तमा किताब पढ्नेछु।' },
    ],
  },
  {
    id: 'vg_4',
    title: '안 + V/A  /  V/A + -지 않아요',
    pattern: '안 + 동사/형용사  अथवा  어간 + 지 않아요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Negation ("do not / is not")',
    meaningNp: 'नकार — "गर्दिनँ / छैन"',
    ruleNoteNp: 'बोलीचालीमा क्रिया/विशेषणको अगाडि 안 राखिन्छ (जस्तै: 안 가요); 공부하다 जस्ता शब्दमा 공부 안 해요 हुन्छ।',
    examples: [
      { korean: '오늘 학교에 안 가요.', romanization: 'Oneul hakgyoe an gayo.', english: 'I am not going to school today.', nepali: 'आज विद्यालय जान्नँ।' },
      { korean: '음식이 맵지 않아요.', romanization: 'Eumsigi maepji anayo.', english: 'The food is not spicy.', nepali: 'खाना पिरो छैन।' },
    ],
  },
  {
    id: 'vg_5',
    title: '못 + V  /  V + -지 못해요',
    pattern: '못 + 동사  अथवा  어간 + 지 못해요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Cannot / Unable to',
    meaningNp: 'असमर्थता — "सक्दिनँ"',
    ruleNoteNp: 'कुनै कारणले वा क्षमता नभएर काम गर्न नसक्दा प्रयोग हुन्छ।',
    examples: [
      { korean: '수영을 못 해요.', romanization: 'Suyeongeul mot haeyo.', english: 'I cannot swim.', nepali: 'म पौडी खेल्न सक्दिनँ।' },
    ],
  },
  {
    id: 'vg_6',
    title: 'V + -고 싶어요',
    pattern: '동사 어간 + 고 싶어요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Want to do ...',
    meaningNp: 'इच्छा — "... गर्न चाहन्छु / मन छ"',
    ruleNoteNp: 'आफ्नो इच्छा व्यक्त गर्न क्रियाको धातु (다 हटाएर) पछि -고 싶어요 जोडिन्छ।',
    examples: [
      { korean: '한국에 가고 싶어요.', romanization: 'Hanguge gago sipeoyo.', english: 'I want to go to Korea.', nepali: 'मलाई कोरिया जान मन छ।' },
      { korean: '물을 마시고 싶어요.', romanization: 'Mureul masigo sipeoyo.', english: 'I want to drink water.', nepali: 'मलाई पानी पिउन मन छ।' },
    ],
  },
  {
    id: 'vg_7',
    title: 'V + -(으)ㄹ 수 있어요 / 없어요',
    pattern: '받침 O + 을 수 있어요 / 받침 X + ㄹ 수 있어요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Can / Cannot (ability or possibility)',
    meaningNp: 'क्षमता — "... गर्न सक्छु / सक्दिनँ"',
    ruleNoteNp: 'कुनै काम गर्ने क्षमता वा सम्भावना छ/छैन भन्न प्रयोग हुन्छ।',
    examples: [
      { korean: '한국어를 읽을 수 있어요.', romanization: 'Hangugeoreul ilgeul su isseoyo.', english: 'I can read Korean.', nepali: 'म कोरियाली पढ्न सक्छु।' },
    ],
  },
  {
    id: 'vg_8',
    title: 'V + -아/어 주세요',
    pattern: '동사 어간 + 아/어/해 주세요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'BASIC',
    meaningEn: 'Please do ... for me',
    meaningNp: 'विनम्र अनुरोध — "कृपया ... गरिदिनुहोस्"',
    ruleNoteNp: 'अरूलाई कुनै काम गरिदिन विनम्र अनुरोध गर्दा प्रयोग गरिन्छ।',
    examples: [
      { korean: '천천히 말해 주세요.', romanization: 'Cheoncheonhi malhae juseyo.', english: 'Please speak slowly.', nepali: 'कृपया बिस्तारै बोलिदिनुहोस्।' },
      { korean: '창문을 열어 주세요.', romanization: 'Changmuneul yeoreo juseyo.', english: 'Please open the window.', nepali: 'कृपया झ्याल खोलिदिनुहोस्।' },
    ],
  },
  {
    id: 'vg_9',
    title: 'V + -(으)세요 / -지 마세요',
    pattern: '어간 + (으)세요 (गर्नुहोस्) / 어간 + 지 마세요 (नगर्नुहोस्)',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Polite command ("Please do") / Prohibition ("Please do not")',
    meaningNp: 'आदेश/निषेध — "... गर्नुहोस् / ... नगर्नुहोस्"',
    ruleNoteNp: 'कसैलाई काम गर्न भन्न -(으)세요 र रोक्न -지 마세요 प्रयोग हुन्छ।',
    examples: [
      { korean: '여기에 앉으세요.', romanization: 'Yeogie anjeuseyo.', english: 'Please sit here.', nepali: 'यहाँ बस्नुहोस्।' },
      { korean: '사진을 찍지 마세요.', romanization: 'Sajineul jjikji maseyo.', english: 'Please do not take photos.', nepali: 'कृपया फोटो नखिच्नुहोस्।' },
    ],
  },
  {
    id: 'vg_10',
    title: 'V/A + -고  vs  V/A + -지만',
    pattern: '어간 + 고 (र/अनि) / 어간 + 지만 (तर)',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'And / And then (-고) vs But (-지만)',
    meaningNp: 'संयोजक — "र / अनि" र "तर"',
    ruleNoteNp: 'दुई वाक्य वा क्रियालाई क्रमशः जोड्न -고 र विपरीत कुरा जोड्न -지만 प्रयोग हुन्छ।',
    examples: [
      { korean: '밥을 먹고 커피를 마셔요.', romanization: 'Babeul meokgo keopireul masyeoyo.', english: 'I eat rice and drink coffee.', nepali: 'भात खाएर कफी पिउँछु।' },
      { korean: '한국어는 어렵지만 재미있어요.', romanization: 'Hangugeoneun eoryeopjiman jaemiisseoyo.', english: 'Korean is difficult, but interesting.', nepali: 'कोरियाली भाषा गाह्रो छ तर रमाइलो छ।' },
    ],
  },
  {
    id: 'vg_11',
    title: 'V/A + -아/어서 (Reason / Sequence)',
    pattern: '어간 + 아서 / 어서 / 해서',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Because / So (reason)',
    meaningNp: 'कारण — "... भएकोले / ... एर"',
    ruleNoteNp: 'कारण बताउन प्रयोग हुन्छ। यसमा भूतकाल (-았/었) जोडिँदैन र अन्त्यमा आदेश (-세요) आउँदैन।',
    examples: [
      { korean: '배가 아파서 병원에 갔어요.', romanization: 'Baega apaseo byeongwone gasseoyo.', english: 'My stomach hurt, so I went to the hospital.', nepali: 'पेट दुखेकोले अस्पताल गएँ।' },
    ],
  },
  {
    id: 'vg_12',
    title: 'V/A + -(으)면 (Conditional)',
    pattern: '받침 O + 으면 / 받침 X वा ㄹ + 면',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'If / When',
    meaningNp: 'शर्त — "... भयो भने / यदि"',
    ruleNoteNp: 'शर्त वा अवस्था जनाउन प्रयोग हुन्छ।',
    examples: [
      { korean: '시간이 있으면 같이 가요.', romanization: 'Sigani isseumyeon gachi gayo.', english: 'If you have time, let’s go together.', nepali: 'समय छ भने सँगै जाऔँ।' },
    ],
  },
  {
    id: 'vg_13',
    title: 'V + -고 있어요 (Progressive)',
    pattern: '동사 어간 + 고 있어요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Am / Is / Are doing (-ing)',
    meaningNp: 'अपूर्ण वर्तमान — "... गरिरहेको छु"',
    ruleNoteNp: 'अहिले चलिरहेको काम देखाउन प्रयोग हुन्छ।',
    examples: [
      { korean: '지금 한국어를 배우고 있어요.', romanization: 'Jigeum hangugeoreul baeugo isseoyo.', english: 'I am learning Korean right now.', nepali: 'म अहिले कोरियाली भाषा सिकिरहेको छु।' },
    ],
  },
  {
    id: 'vg_14',
    title: 'V + -아/어야 해요 (Obligation)',
    pattern: '어간 + 아야 / 어야 / 해야 해요',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Must / Have to',
    meaningNp: 'अनिवार्यता — "... गर्नुपर्छ"',
    ruleNoteNp: 'कुनै काम अनिवार्य रूपमा गर्नैपर्ने हुँदा प्रयोग हुन्छ।',
    examples: [
      { korean: '내일 일찍 일어나야 해요.', romanization: 'Naeil iljjik ireonaya haeyo.', english: 'I have to wake up early tomorrow.', nepali: 'भोलि बिहानै उठ्नुपर्छ।' },
    ],
  },
  {
    id: 'vg_15',
    title: 'V + -(으)러 가다 / 오다 (Purpose)',
    pattern: '받침 O + 으러 가다 / 받침 X वा ㄹ + 러 가다',
    group: 'VERB_ADJ_GRAMMAR',
    level: 'TOPIK1',
    meaningEn: 'Go / Come in order to ...',
    meaningNp: 'उद्देश्य — "... गर्न जानु / आउनु"',
    ruleNoteNp: 'कुनै काम गर्ने उद्देश्यले कतै जाँदा वा आउँदा प्रयोग हुन्छ।',
    examples: [
      { korean: '점심을 먹으러 식당에 가요.', romanization: 'Jeomsimeul meogeureo sikdange gayo.', english: 'I go to the restaurant to eat lunch.', nepali: 'दिउँसोको खाना खान रेस्टुरेन्ट जान्छु।' },
    ],
  },
];

// ────────────────────────────────────────────────────────────
// BASICS -> TOPIK I STUDY PLAN (6 PHASES)
// ────────────────────────────────────────────────────────────
export interface StudyPlanPhase {
  phase: number;
  title: string;
  titleNp: string;
  duration: string;
  levelBadge: 'BASICS' | 'TOPIK I L1' | 'TOPIK I L2';
  goalEn: string;
  goalNp: string;
  vocabFocus: string[];
  grammarFocus: string[];
  sampleSentence: { korean: string; nepali: string };
}

export type ParticleGroup =
  | 'TOPIC_SUBJECT'
  | 'OBJECT'
  | 'LOCATION_TIME'
  | 'ACTION_PLACE'
  | 'MEANS_DIR'
  | 'AND_WITH';

export const PARTICLE_CLASSIFICATIONS: {
  id: ParticleGroup | 'ALL';
  particle: string;
  label: string;
  labelNp: string;
  usageNp: string;
}[] = [
  { id: 'ALL', particle: '전체', label: 'All Particles', labelNp: 'सबै कणहरू', usageNp: 'सबै आधारभूत शब्दहरू' },
  { id: 'TOPIC_SUBJECT', particle: '은/는 • 이/가', label: 'Topic & Subject', labelNp: 'विषय र कर्ता', usageNp: 'व्यक्ति, सर्वनाम, र कर्ता/वस्तु नामहरू' },
  { id: 'OBJECT', particle: '을/를', label: 'Object Marker', labelNp: 'कर्म (लाई)', usageNp: 'खाइने, पिइने, किनमेल र प्रयोग हुने वस्तु/फलफूल/क्रिया' },
  { id: 'LOCATION_TIME', particle: '에', label: 'Place & Time', labelNp: 'स्थान र समय (मा)', usageNp: 'जाने/पुग्ने ठाउँ, समय, दिन र महिना' },
  { id: 'ACTION_PLACE', particle: '에서', label: 'Action Location', labelNp: 'कार्य स्थान (मा/बाट)', usageNp: 'काम वा क्रियाकलाप हुने स्थानहरू' },
  { id: 'MEANS_DIR', particle: '(으)로', label: 'Means & Direction', labelNp: 'साधन र दिशा (द्वारा/तिर)', usageNp: 'यातायात, दिशा र औजारहरू' },
  { id: 'AND_WITH', particle: '하고 • 와/과', label: 'And & With', labelNp: 'र / सँग', usageNp: 'परिवार, साथी र जोडी नामहरू' },
];

export function getWordParticleGroup(item: ClassifiedVocabItem): ParticleGroup {
  if (item.pos === 'PRONOUN') return 'TOPIC_SUBJECT';
  if (item.pos === 'VERB' || item.pos === 'ADJECTIVE' || item.pos === 'ADVERB') {
    if (item.pos === 'VERB') return 'OBJECT';
    return 'TOPIC_SUBJECT';
  }
  switch (item.nounCategory) {
    case 'FRUITS_VEG':
    case 'FOOD_DRINK':
    case 'OBJECTS':
    case 'NUMBERS_COUNTERS':
      return 'OBJECT';
    case 'TIME_CALENDAR':
      return 'LOCATION_TIME';
    case 'PLACES':
      return 'ACTION_PLACE';
    case 'TRANSPORT_DIR':
      return 'MEANS_DIR';
    case 'PEOPLE_FAMILY':
      return 'AND_WITH';
    default:
      return 'TOPIC_SUBJECT';
  }
}

export type GrammarAttachType = 'NOUN' | 'VST' | 'ADJ';

export function getGrammarAttachType(g: ClassifiedGrammarItem): GrammarAttachType {
  if (g.group === 'NOUN_GRAMMAR') return 'NOUN';
  if (g.id === 'vg_11' || g.id === 'vg_4' || g.id === 'vg_1' || g.id === 'vg_2' || g.id === 'vg_10' || g.id === 'vg_12') {
    if (g.title.includes('A') || g.pattern.includes('형용사')) return 'ADJ';
  }
  return 'VST';
}

// ─── KOREAN NUMBERS & RULES (SINO-KOREAN vs NATIVE KOREAN) ─────────────────────

export interface KoreanNumberRule {
  id: string;
  titleNp: string;
  badge: string;
  summaryNp: string;
  rulePointsNp: string[];
  exceptionsNp: string[];
  examples: {
    korean: string;
    readingNp: string;
    meaningNp: string;
  }[];
}

export interface KoreanNumberItem {
  num: string;
  sino: string;
  sinoRom: string;
  sinoNp: string;
  native?: string;
  nativeShort?: string;
  nativeRom?: string;
  nativeNp?: string;
}

export interface KoreanCounterItem {
  id: string;
  counter: string;
  system: 'NATIVE' | 'SINO';
  meaningEn: string;
  meaningNp: string;
  exampleKo: string;
  exampleRom: string;
  exampleNp: string;
}

export const KOREAN_NUMBER_RULES: KoreanNumberRule[] = [
  {
    id: 'nr_1',
    titleNp: '१. सिनो-कोरियन संख्या (일, 이, 삼, 사...) — प्रयोग, नियम र अपवाद',
    badge: 'Sino-Korean (सिनो)',
    summaryNp: 'चिनियाँ मूलबाट आएका संख्या — पैसा, मिति, मिनेट, फोन नम्बर र १०० वा सोभन्दा माथिका संख्यामा प्रयोग हुन्छ।',
    rulePointsNp: [
      'पैसा / मूल्य (원): रकम वा सामानको मूल्य भन्न सिनो-कोरियन प्रयोग हुन्छ (जस्तै: 천 원 = १,००० वन)।',
      'समयको मिनेट (분) र सेकेन्ड (초): मिनेट र सेकेन्ड सधैँ सिनो-कोरियनमा भनिन्छ (जस्तै: 십 분 = १० मिनेट)।',
      'मिति, महिना र वर्ष: वर्ष (년), महिना (월) र तारिख (일) सधैँ सिनो-कोरियनमा हुन्छ (जस्तै: 오월 오일 = मे ५)।',
      'नम्बर, तल्ला र १००+ संख्या: फोन नम्बर, बस नम्बर, तल्ला (층), पाठ नम्बर (과) र १०० (백), १,००० (천), १०,००० (만) मा सिनो-कोरियन लाग्छ।',
      '११–९९ बनाउने तरीका: ११–१९ मा दस (십) पछि एकाइ राखिन्छ (१२ = 십이)। २०–९९ मा [अंक + 십 + अंक] राखिन्छ (२५ = 이십오)।',
    ],
    exceptionsNp: [
      'महिना अपवाद १ (६ महिना): 육 (६) + 월 (महिना) = "육월" नभई "유월" [युवल्] उच्चारण र लेखाइ हुन्छ।',
      'महिना अपवाद २ (१० महिना): 십 (१०) + 월 (महिना) = "십월" नभई "시월" [सिवल्] उच्चारण र लेखाइ हुन्छ।',
      '० (शून्य) को नियम: सामान्य हिसाब/गणितमा "영" [यङ्] भनिन्छ, तर फोन नम्बर वा कोठा नम्बरमा "공" [खोङ्] प्रयोग गरिन्छ (०१० = 공일공)।',
      'अगाडि १ (일) नलेख्ने नियम: १० (십), १०० (백), १,००० (천), १०,००० (만) को अगाडि "일" राखिँदैन ("일십" ❌ → "십" ✅)। तर १० करोड (일억) मा भने "일" राखिन्छ।',
    ],
    examples: [
      { korean: '오천 원', readingNp: 'ओछन् वन्', meaningNp: '५,००० वन (पैसा)' },
      { korean: '유월 십오일', readingNp: 'युवल् सिबोइल्', meaningNp: 'जुन १५ (अपवाद: 6월 → 유월)' },
      { korean: '시월 삼일', readingNp: 'सिवल् सामिल्', meaningNp: 'अक्टोबर ३ (अपवाद: 10월 → 시월)' },
      { korean: '공일공 - 일이삼사', readingNp: 'खोङ्-इल्-गोङ् इल्-इ-साम्-सा', meaningNp: '०१०-१२३४ (फोनमा ० = 공)' },
      { korean: '사 층', readingNp: 'सा छुङ्', meaningNp: 'चौथो तल्ला (४ फ्लोर)' },
      { korean: '이십오', readingNp: 'इसिबो', meaningNp: '२५ (२ + १० + ५)' },
    ],
  },
  {
    id: 'nr_2',
    titleNp: '२. नेटिभ / मौलिक कोरियन संख्या (하나, 둘, 셋...) — प्रयोग, नियम र अपवाद',
    badge: 'Native Korean (नेटिभ १–९९)',
    summaryNp: 'शुद्ध कोरियाली संख्या १ देखि ९९ सम्म मात्र हुन्छ (१०० बाट सिनो-कोरियन नै प्रयोग हुन्छ)।',
    rulePointsNp: [
      'सामान / वस्तु गन्न (개): फलफूल, कापी, टेबल आदि सामान गन्दा नेटिभ प्रयोग हुन्छ (사과 한 개 = स्याउ १ वटा)।',
      'मान्छे गन्न (명 / 분): सामान्यमा "명" र आदरार्थीमा "분" काउन्टरसँग नेटिभ प्रयोग हुन्छ (학생 두 명 = विद्यार्थी २ जना)।',
      'जनावर गन्न (마리) र उमेर बताउन (살): कुकुर, बिरालो आदिमा "마리" र उमेर भन्न "살" प्रयोग हुन्छ (스무 살 = २० वर्ष)।',
      'समयको घण्टा / बजे (시) र पटक (번): कति बज्यो र कति पटक भन्न नेटिभ प्रयोग हुन्छ (세 시 = ३ बजे, 두 번 = २ पटक)।',
      '११–९९ बनाउने नियम: दसको समूह (열 १०, 스물 २०, 서른 ३०...) पछाडि १–९ जोडिन्छ (१५ = 열다섯, ३२ = 서른둘)। १०० देखि सिनो (백) लाग्छ।',
    ],
    exceptionsNp: [
      'छोटो बन्ने मुख्य अपवाद (४ + १ संख्या): संख्याको लगत्तै पछाडि काउन्टर (개, 명, 살, 시, 마리, 병, 잔, 권, 번) आउँदा यी ५ संख्या छोटो हुन्छन्:',
      '  • 하나 (१) → 한 (हान)  |  जस्तै: 한 개 (एउटा), 한 시 (१ बजे)',
      '  • 둘 (२) → 두 (थु)     |  जस्तै: 두 명 (दुई जना), 두 잔 (२ कप)',
      '  • 셋 (३) → 세 (से)     |  जस्तै: 세 마리 (तीन वटा), 세 병 (३ बोतल)',
      '  • 넷 (४) → 네 (ने)     |  जस्तै: 네 권 (चार थान किताब), 네 시 (४ बजे)',
      '  • 스물 (२०) → 스무 (सुमु) | तर २१, २२... मा "스물" पूरा रहन्छ र पछाडिको "한/두/세/네" मात्र छोटो हुन्छ (२१ वर्ष = 스물한 살, २१ वटा = 스물한 개 ✅, 스무한 ❌)!',
      '० (शून्य) हुँदैन: नेटिभ कोरियनमा ० हुँदैन; ० भन्नुपर्दा सिनो-कोरियन (영 / 공) नै प्रयोग गरिन्छ।',
    ],
    examples: [
      { korean: '사과 한 개', readingNp: 'साग्वा हान् गे', meaningNp: 'स्याउ १ वटा (하나 → 한)' },
      { korean: '사람 두 명', readingNp: 'साराम् थु म्यङ्', meaningNp: 'मान्छे २ जना (둘 → 두)' },
      { korean: '커피 세 잔', readingNp: 'खफी से जान्', meaningNp: 'कफी ३ कप (셋 → 세)' },
      { korean: '개 네 마리', readingNp: 'खे ने मारी', meaningNp: 'कुकुर ४ वटा (넷 → ने)' },
      { korean: '스무 살', readingNp: 'सुमु साल्', meaningNp: '२० वर्ष उमेर (스물 → 스무)' },
      { korean: '스물한 살', readingNp: 'सुमुल्हान् साल्', meaningNp: '२१ वर्ष (पछाडिको 한 मात्र छोटो)' },
    ],
  },
  {
    id: 'nr_3',
    titleNp: '३. समय (घण्टा + मिनेट) र ठूला संख्या (१०,००० = 만) — मिश्रित नियम र अपवाद',
    badge: 'समय र ठूला संख्या',
    summaryNp: 'दैनिक जीवनमा समय बताउँदा नेटिभ र सिनो मिसाइन्छ, र ठूला संख्या ४–४ शून्य (만) का आधारमा गनिन्छ।',
    rulePointsNp: [
      'समयको नियम १ — घण्टा (시) = नेटिभ (छोटो रूप): बजे बताउँदा सधैँ 한 시 (१ बजे), 두 시 (२ बजे) ... 열두 시 (१२ बजे) हुन्छ।',
      'समयको नियम २ — मिनेट (분) र सेकेन्ड (초) = सिनो-कोरियन: मिनेट बताउँदा सधैँ 오 분 (५ मिनेट), 십 분 (१० मिनेट), 이십오 분 (२५ मिनेट) हुन्छ।',
      'ठूला संख्याको नियम (१०,००० = 만 एकाइ): नेपालीमा ३ अंकपछि हजार (१,०००) बाट लाख (१,००,०००) गनिन्छ, तर कोरियनमा १०,००० (만) लाई मुख्य एकाइ मानिन्छ:',
      '  • १०,००० = 만 (मान्)  |  १,००,००० (१ लाख) = 십만 (१० × १०,०००)',
      '  • १०,००,००० (१० लाख) = 백만  |  १,००,००,००० (१ करोड) = 천만  |  १०,००,००,००० (१० करोड) = 일억',
    ],
    exceptionsNp: [
      'समयको अपवाद (반 = आधा / ३० मिनेट): "३० मिनेट" भन्नुपर्दा "삼십 분" को सट्टा प्रायः छोटकरीमा "반" (बान् = आधा) भनिन्छ (जस्तै: ४:३० = 네 시 반)।',
      'AM / PM राख्ने नियम: कोरियालीमा बिहान/दिउँसो अगाडि आउँछ — 오전 (ओजन् = AM / बिहान), 오후 (ओहु = PM / दिउँसो) + समय (जस्तै: 오후 세 시 = दिउँसो ३ बजे)।',
      'हजार/दस हजारमा "일" अपवाद: १०,००० को लागि "일만" नभनी "만" मात्र भनिन्छ (१५,००० = 만 오천), तर १० करोडमा "억" मात्र नभनी "일억" भनिन्छ।',
    ],
    examples: [
      { korean: '한 시 십 분', readingNp: 'हान् सि सिप् बुन्', meaningNp: '१ बजेर १० मिनेट (नेटिभ + सिनो)' },
      { korean: '네 시 반', readingNp: 'ने सि बान्', meaningNp: 'साढे ४ बजे (अपवाद: ३० मि. = 반)' },
      { korean: '오후 아홉 시 이십오 분', readingNp: 'ओहु आहोप् सि इसिबो बुन्', meaningNp: 'बेलुका ९ बजेर २५ मिनेट' },
      { korean: '만 오천 원', readingNp: 'मान् ओछन् वन्', meaningNp: '१५,००० वन (१०,००० + ५,०००)' },
      { korean: '십만 원', readingNp: 'सिम्मान् वन्', meaningNp: '१,००,००० (एक लाख) वन' },
      { korean: '백만 명', readingNp: 'बैङ्मान् म्यङ्', meaningNp: '१० लाख मान्छे' },
    ],
  },
];

export const KOREAN_NUMBERS_LIST: KoreanNumberItem[] = [
  { num: '0', sino: '영 / 공', sinoRom: 'yeong / gong', sinoNp: 'यङ् / खोङ् (फोन)', native: '—', nativeRom: '—', nativeNp: 'नेटिभमा ० हुँदैन' },
  { num: '1', sino: '일', sinoRom: 'il', sinoNp: 'इल्', native: '하나', nativeShort: '한', nativeRom: 'hana (han)', nativeNp: 'हाना (छोटो: हान्)' },
  { num: '2', sino: '이', sinoRom: 'i', sinoNp: 'इ', native: '둘', nativeShort: '두', nativeRom: 'dul (du)', nativeNp: 'थुल् (छोटो: थु)' },
  { num: '3', sino: '삼', sinoRom: 'sam', sinoNp: 'साम्', native: '셋', nativeShort: '세', nativeRom: 'set (se)', nativeNp: 'सेत् (छोटो: से)' },
  { num: '4', sino: '사', sinoRom: 'sa', sinoNp: 'सा', native: '넷', nativeShort: '네', nativeRom: 'net (ne)', nativeNp: 'नेत् (छोटो: ने)' },
  { num: '5', sino: '오', sinoRom: 'o', sinoNp: 'ओ', native: '다섯', nativeRom: 'daseot', nativeNp: 'थासत्' },
  { num: '6', sino: '육', sinoRom: 'yuk', sinoNp: 'युक्', native: '여섯', nativeRom: 'yeoseot', nativeNp: 'यसत्' },
  { num: '7', sino: '칠', sinoRom: 'chil', sinoNp: 'छिल्', native: '일곱', nativeRom: 'ilgop', nativeNp: 'इल्गोप्' },
  { num: '8', sino: '팔', sinoRom: 'pal', sinoNp: 'फाल्', native: '여덟', nativeRom: 'yeodeol', nativeNp: 'यदल्' },
  { num: '9', sino: '구', sinoRom: 'gu', sinoNp: 'खु', native: '아홉', nativeRom: 'ahop', nativeNp: 'आहोप्' },
  { num: '10', sino: '십', sinoRom: 'sip', sinoNp: 'सिप्', native: '열', nativeRom: 'yeol', nativeNp: 'यल्' },
  { num: '11', sino: '십일', sinoRom: 'sibil', sinoNp: 'सिबिल्', native: '열하나', nativeShort: '열한', nativeRom: 'yeolhana', nativeNp: 'यल्हाना (열한)' },
  { num: '12', sino: '십이', sinoRom: 'sibi', sinoNp: 'सिबी', native: '열둘', nativeShort: '열두', nativeRom: 'yeoldul', nativeNp: 'यल्दुल् (열두)' },
  { num: '13', sino: '십삼', sinoRom: 'sipsam', sinoNp: 'सिप्साम्', native: '열셋', nativeShort: '열세', nativeRom: 'yeolset', nativeNp: 'यल्सेत् (열세)' },
  { num: '14', sino: '십사', sinoRom: 'sipsa', sinoNp: 'सिप्सा', native: '열넷', nativeShort: '열네', nativeRom: 'yeolnet', nativeNp: 'यल्नेत् (열네)' },
  { num: '15', sino: '십오', sinoRom: 'sibo', sinoNp: 'सिबो', native: '열다섯', nativeRom: 'yeoldaseot', nativeNp: 'यल्दासत्' },
  { num: '16', sino: '십육', sinoRom: 'simnyuk', sinoNp: 'सिम्न्युक्', native: '열여섯', nativeRom: 'yeolyeoseot', nativeNp: 'यल्-यसत्' },
  { num: '17', sino: '십칠', sinoRom: 'sipchil', sinoNp: 'सिप्छिल्', native: '열일곱', nativeRom: 'yeorilgop', nativeNp: 'यल्-इल्गोप्' },
  { num: '18', sino: '십팔', sinoRom: 'sippal', sinoNp: 'सिप्फाल्', native: '열여덟', nativeRom: 'yeolyeodeol', nativeNp: 'यल्-यदल्' },
  { num: '19', sino: '십구', sinoRom: 'sipgu', sinoNp: 'सिप्खु', native: '열아홉', nativeRom: 'yeorahop', nativeNp: 'यल्-आहोप्' },
  { num: '20', sino: '이십', sinoRom: 'isip', sinoNp: 'इसिप्', native: '스물', nativeShort: '스무', nativeRom: 'seumul (seumu)', nativeNp: 'सुमुल् (छोटो: सुमु)' },
  { num: '30', sino: '삼십', sinoRom: 'samsip', sinoNp: 'साम्सिप्', native: '서른', nativeRom: 'seoreun', nativeNp: 'सरुन्' },
  { num: '40', sino: '사십', sinoRom: 'sasip', sinoNp: 'सासिप्', native: '마흔', nativeRom: 'maheun', nativeNp: 'माहुन्' },
  { num: '50', sino: '오십', sinoRom: 'osip', sinoNp: 'ओसिप्', native: '쉰', nativeRom: 'swin', nativeNp: 'सुइन्' },
  { num: '60', sino: '육십', sinoRom: 'yuksip', sinoNp: 'युक्सिप्', native: '예순', nativeRom: 'yesun', nativeNp: 'येसुन्' },
  { num: '70', sino: '칠십', sinoRom: 'chilsip', sinoNp: 'छिल्सिप्', native: '일흔', nativeRom: 'ilheun', nativeNp: 'इलुन्' },
  { num: '80', sino: '팔십', sinoRom: 'palsip', sinoNp: 'फाल्सिप्', native: '여든', nativeRom: 'yeodeun', nativeNp: 'यदुन्' },
  { num: '90', sino: '구십', sinoRom: 'gusip', sinoNp: 'खुसिप्', native: '아흔', nativeRom: 'aheun', nativeNp: 'आहुन्' },
  { num: '100', sino: '백', sinoRom: 'baek', sinoNp: 'बैक्', native: '—', nativeRom: '—', nativeNp: '१०० बाट सिनो मात्र' },
  { num: '1,000', sino: '천', sinoRom: 'cheon', sinoNp: 'छन्', native: '—', nativeRom: '—', nativeNp: '१,०००' },
  { num: '10,000', sino: '만', sinoRom: 'man', sinoNp: 'मान्', native: '—', nativeRom: '—', nativeNp: '१० हजार' },
  { num: '100,000', sino: '십만', sinoRom: 'simman', sinoNp: 'सिम्मान्', native: '—', nativeRom: '—', nativeNp: '१ लाख' },
  { num: '1,000,000', sino: '백만', sinoRom: 'baengman', sinoNp: 'बैङ्मान्', native: '—', nativeRom: '—', nativeNp: '१० लाख' },
  { num: '100,000,000', sino: '억', sinoRom: 'eok', sinoNp: 'अक्', native: '—', nativeRom: '—', nativeNp: '१० करोड' },
];

export const KOREAN_COUNTERS_LIST: KoreanCounterItem[] = [
  { id: 'cnt_1', counter: '개', system: 'NATIVE', meaningEn: 'General items / objects / fruits', meaningNp: 'सामान, फलफूल र सामान्य वस्तु गन्दा (वटा)', exampleKo: '오렌지 세 개', exampleRom: 'orenji se gae', exampleNp: 'सुन्तला ३ वटा' },
  { id: 'cnt_2', counter: '명', system: 'NATIVE', meaningEn: 'People (casual / standard)', meaningNp: 'मान्छे गन्दा (जना)', exampleKo: '학생 다섯 명', exampleRom: 'haksaeng daseot myeong', exampleNp: 'विद्यार्थी ५ जना' },
  { id: 'cnt_3', counter: '분', system: 'NATIVE', meaningEn: 'People (honorific / polite)', meaningNp: 'मान्छे गन्दा (आदरार्थी - जना)', exampleKo: '선생님 두 분', exampleRom: 'seonsaengnim du bun', exampleNp: 'शिक्षक २ जना (आदर)' },
  { id: 'cnt_4', counter: '마리', system: 'NATIVE', meaningEn: 'Animals, birds, fish', meaningNp: 'पशुपन्छी र माछा गन्दा (वटा)', exampleKo: '고양이 한 마리', exampleRom: 'goyangi han mari', exampleNp: 'बिरालो १ वटा' },
  { id: 'cnt_5', counter: '병', system: 'NATIVE', meaningEn: 'Bottles', meaningNp: 'बोतल गन्दा (बोतल)', exampleKo: '물 두 병', exampleRom: 'mul du byeong', exampleNp: 'पानी २ बोतल' },
  { id: 'cnt_6', counter: '잔', system: 'NATIVE', meaningEn: 'Cups / glasses', meaningNp: 'कप / गिलास गन्दा', exampleKo: '커피 네 잔', exampleRom: 'keopi ne jan', exampleNp: 'कफी ४ कप' },
  { id: 'cnt_7', counter: '권', system: 'NATIVE', meaningEn: 'Books / notebooks', meaningNp: 'किताब / कापी गन्दा (थान)', exampleKo: '책 한 권', exampleRom: 'chaek han gwon', exampleNp: 'किताब १ थान' },
  { id: 'cnt_8', counter: '장', system: 'NATIVE', meaningEn: 'Flat things (paper, tickets)', meaningNp: 'पाता (कागज, टिकट, फोटो) गन्दा', exampleKo: '표 두 장', exampleRom: 'pyo du jang', exampleNp: 'टिकट २ वटा' },
  { id: 'cnt_9', counter: '대', system: 'NATIVE', meaningEn: 'Vehicles & machines', meaningNp: 'गाडी, मेसिन, कम्प्युटर गन्दा', exampleKo: '자동차 한 대', exampleRom: 'jadongcha han dae', exampleNp: 'गाडी १ वटा' },
  { id: 'cnt_10', counter: '켤레', system: 'NATIVE', meaningEn: 'Pairs (shoes, socks, gloves)', meaningNp: 'जोडी (जुत्ता, मोजा, पन्जा) गन्दा', exampleKo: '신발 한 켤레', exampleRom: 'sinbal han kyeolle', exampleNp: 'जुत्ता १ जोडी' },
  { id: 'cnt_11', counter: '살', system: 'NATIVE', meaningEn: 'Age (years old)', meaningNp: 'उमेर गन्दा (वर्ष)', exampleKo: '스무 살', exampleRom: 'seumu sal', exampleNp: '२० वर्ष उमेर' },
  { id: 'cnt_12', counter: '시', system: 'NATIVE', meaningEn: 'O’clock (hour of day)', meaningNp: 'बजे (घण्टा) बताउँदा', exampleKo: '일곱 시', exampleRom: 'ilgop si', exampleNp: '७ बजे' },
  { id: 'cnt_13', counter: '분 (min)', system: 'SINO', meaningEn: 'Minutes (time)', meaningNp: 'मिनेट बताउँदा', exampleKo: '삼십 분', exampleRom: 'samsip bun', exampleNp: '३० मिनेट' },
  { id: 'cnt_14', counter: '원', system: 'SINO', meaningEn: 'Korean currency (Won)', meaningNp: 'कोरियाली मुद्रा (वन)', exampleKo: '만 원', exampleRom: 'man won', exampleNp: '१०,००० वन' },
  { id: 'cnt_15', counter: '월 / 일', system: 'SINO', meaningEn: 'Month / Day of month', meaningNp: 'महिना / तारिख', exampleKo: '오월 오일', exampleRom: 'owol o-il', exampleNp: 'मे ५ तारिख' },
  { id: 'cnt_16', counter: '층', system: 'SINO', meaningEn: 'Floor / story of building', meaningNp: 'भवनको तल्ला गन्दा', exampleKo: '사 층', exampleRom: 'sa cheung', exampleNp: 'चौथो तल्ला' },
  { id: 'cnt_17', counter: '번', system: 'SINO', meaningEn: 'Number / bus / platform', meaningNp: 'नम्बर (बस नं., क्रम संख्या)', exampleKo: '이백 번 버스', exampleRom: 'ibaek beon beoseu', exampleNp: '२०० नम्बरको बस' },
  { id: 'cnt_18', counter: '번 (times)', system: 'NATIVE', meaningEn: 'Times / frequency (once, twice)', meaningNp: 'पटक / चोटी गन्दा', exampleKo: '세 번', exampleRom: 'se beon', exampleNp: '३ पटक / ३ चोटी' },
];

export const BASICS_TOPIK1_STUDY_PLAN: StudyPlanPhase[] = [
  {
    phase: 1,
    title: 'Phase 1: Hangul Consonants, Vowels & Syllables',
    titleNp: 'चरण १: हङ्गल व्यञ्जन, स्वर र अक्षर निर्माण',
    duration: 'Days 1–5',
    levelBadge: 'BASICS',
    goalEn: 'Master all 19 consonants, 21 vowels, positional Nepali sounds (सुरु/बीच/तल), and build Consonant + Vowel blocks.',
    goalNp: '१९ व्यञ्जन र २१ स्वर वर्णको सुरु/बीच/तल ध्वनि चिनेर अक्षर (가~하) जोड्न र पढ्न सिक्ने।',
    vocabFocus: ['14 Basic + 5 Double Consonants', '10 Basic + 11 Compound Vowels', '14×10 & Double Syllable Matrix reading'],
    grammarFocus: ['Syllable block structure (C+V and C+V+C Batchim)', 'Korean word order: Subject + Object + Verb (SOV)'],
    sampleSentence: { korean: '가방, 나무, 사과, 한국', nepali: 'झोला, रूख, स्याउ, कोरिया' },
  },
  {
    phase: 2,
    title: 'Phase 2: Pronunciation Rules & Korean Numbers',
    titleNp: 'चरण २: उच्चारण नियम र सिनो/नेटिभ संख्या',
    duration: 'Days 6–12',
    levelBadge: 'BASICS',
    goalEn: 'Learn 7 Batchim sounds, sound-change rules (Linking, Nasalization, Tensification, Aspiration), and Sino vs Native numbers + counters.',
    goalNp: '७ फाच्छिम, अक्षर ठोक्किँदा हुने नियम र सिनो/नेटिभ संख्या (काउन्टर र अपवाद सहित) पक्का गर्ने।',
    vocabFocus: ['50 Practice Pronunciation Words + 10-Q Quiz', 'Sino-Korean (일, 이, 삼) & Native Korean (하나, 둘, 셋)', '18 Essential Counters (개, 명, 시, 분, 원)'],
    grammarFocus: ['Shortening rule: 하나→한, 둘→दु/두, 셋→세, 넷→네, 스물→스무', 'Month exceptions: 유월 (Jun), 시월 (Oct)'],
    sampleSentence: { korean: '한국어가 좋아요 · 사과 한 개에 천 원이에요', nepali: 'कोरियाली भाषा राम्रो छ · एउटा स्याउको १,००० वन हो' },
  },
  {
    phase: 3,
    title: 'Phase 3: Basic Grammar (100 Rules) & Particle Attachments',
    titleNp: 'चरण ३: आधारभूत व्याकरण (१०० नियम) र पार्टिकल प्रयोग',
    duration: 'Days 13–21',
    levelBadge: 'BASICS',
    goalEn: 'Understand how Noun + Particle, Verb Stems (VST), and Adjective Stems attach to form real Korean sentences.',
    goalNp: 'नाम (Noun + Particle), क्रिया धातु (VST) र विशेषण (Adj) मा व्याकरण जोडेर वाक्य बनाउन सिक्ने।',
    vocabFocus: ['Particles: 은/는, 이/가, 을/를, 에, 에서, (으)로, 하고', 'Polite endings & Question/Negative particles'],
    grammarFocus: ['N + 입니다 / 이에요·예요', 'V/A + -아/어요 (Present) & -았/었어요 (Past)', '-(으)ㄹ 거예요 (Future), 안 / -지 않아요'],
    sampleSentence: { korean: '저는 매일 집에서 한국어를 공부해요.', nepali: 'म हरेक दिन घरमा कोरियाली भाषा पढ्छु।' },
  },
  {
    phase: 4,
    title: 'Phase 4: 500 Basic Words, Self-Test & Placement Test',
    titleNp: 'चरण ४: ५०० आधारभूत शब्द, अभ्यास र प्लेसमेन्ट टेस्ट',
    duration: 'Days 22–30',
    levelBadge: 'BASICS',
    goalEn: 'Memorize 500 classified words (Places, Fruits, Pronouns, Adverbs, Verbs) using Hide Meanings, then pass Placement Test (80%+).',
    goalNp: 'अर्थ लुकाएर (Hide) ५०० शब्दको स्व-अभ्यास गरी प्लेसमेन्ट टेस्ट पास गरेर TOPIK I वा EPS-TOPIK सुरु गर्ने।',
    vocabFocus: ['Classified Nouns (Places, Food, Tools, People, Time)', 'Pronouns (저, 이것, 여기) & Adverbs (자주, 빨리)', 'Core Verbs & Adjectives with Audio'],
    grammarFocus: ['Connecting clauses (-고, -지만, -아/어서)', 'Read aloud with speaker icon & pass Basics Placement Test'],
    sampleSentence: { korean: '시장에서 신선한 사과하고 우유를 샀어요.', nepali: 'बजारमा ताजा स्याउ र दूध किनें।' },
  },
  {
    phase: 4,
    title: 'Phase 4: Verbs, Adjectives, Adverbs & Core Tenses',
    titleNp: 'चरण ४: क्रिया, विशेषण, क्रियाविशेषण र काल (Tenses)',
    duration: 'Week 5–6 (Days 29–42)',
    levelBadge: 'TOPIK I L1',
    goalEn: 'Conjugate essential Verbs & Adjectives in Present, Past, Future, Negation, and Desires.',
    goalNp: 'आधारभूत क्रिया र विशेषणलाई वर्तमान, भूत, भविष्यत्, नकार र इच्छा रूपान्तरण गर्ने।',
    vocabFocus: ['30 Core Verbs (가다, 먹다, 보다, 공부하다)', '24 Core Adjectives (크다, 좋다, 맛있다)', '20 Adverbs (아주, 빨리, 자주)'],
    grammarFocus: ['-아/어요 (Present)', '-았/었어요 (Past)', '-(으)ㄹ 거예요 (Future)', '안 / 못 / -고 싶어요', '-아/어 주세요'],
    sampleSentence: { korean: '어제 친구하고 영화를 보고 싶었어요.', nepali: 'हिजो साथीसँग फिल्म हेर्न मन थियो।' },
  },
  {
    phase: 5,
    title: 'Phase 5: TOPIK I Level 1 Connectors & Daily Dialogues',
    titleNp: 'चरण ५: TOPIK I Level 1 वाक्य जोड्ने नियम र दैनिक संवाद',
    duration: 'Week 7–8 (Days 43–56)',
    levelBadge: 'TOPIK I L1',
    goalEn: 'Combine clauses smoothly, give polite commands/prohibitions, and build 400+ TOPIK I L1 words.',
    goalNp: 'दुई वाक्य जोड्ने (-고, -지만, -아/어서), अनुरोध/निषेध र TOPIK I Level 1 का शब्दहरू पूरा गर्ने।',
    vocabFocus: ['TOPIK I Lessons 1–15 Vocabulary', 'Counters (개, 명, 병, 잔)', 'Transport & Directions'],
    grammarFocus: ['-고 / -지만 / -아/어서', '-(으)세요 / -지 마세요', '-(으)ㄹ 수 있어요/없어요', '-(으)로 / 부터~까지'],
    sampleSentence: { korean: '시간이 있으면 버스로 공원에 같이 가세요.', nepali: 'समय छ भने बसमा सँगै पार्क जानुहोस्।' },
  },
  {
    phase: 6,
    title: 'Phase 6: TOPIK I Level 2 Mastery & Mock Practice',
    titleNp: 'चरण ६: TOPIK I Level 2 पूर्णता र परीक्षा अभ्यास',
    duration: 'Week 9–10 (Days 57–70)',
    levelBadge: 'TOPIK I L2',
    goalEn: 'Master conditions, obligations, modifiers, indirect experiences, and TOPIK I Listening & Reading.',
    goalNp: 'शर्त, अनिवार्यता, विशेषण/क्रिया रूपान्तरण र TOPIK I सुन्ने तथा पढ्ने अभ्यास पूरा गर्ने।',
    vocabFocus: ['TOPIK I Level 2 Lessons 16–30 Vocabulary', 'Emotions, Health, Travel, Shopping, Seasons'],
    grammarFocus: ['-(으)면 (If)', '-아/어야 해요 (Must)', '-고 있어요 (-ing)', '-(으)러 가다', 'A-(으)ㄴ N / V-는 N', 'N보다'],
    sampleSentence: { korean: '한국에 가려면 한국어를 열심히 공부해야 해요.', nepali: 'कोरिया जानको लागि कोरियाली भाषा मेहेनतका साथ पढ्नुपर्छ।' },
  },
];
