// ============================================================
// 500 COMMON & BASIC HIGH-FREQUENCY KOREAN WORDS (1 TO 500)
// Covers Basic Survival, All Nouns, Pronouns, Adverbs, Verbs & Adj
// Every word includes Hangul, Romanization, English, and Nepali
// ============================================================

export type CommonPOSFilter =
  | 'ALL'
  | 'NOUN'
  | 'PRONOUN'
  | 'ADVERB'
  | 'VERB'
  | 'ADJECTIVE'
  | 'EXPRESSION';

export type CommonNounSubType =
  | 'ALL'
  | 'PLACES'
  | 'FRUITS_VEG'
  | 'FOOD_DRINK'
  | 'OBJECTS'
  | 'PEOPLE'
  | 'TIME_NUMBERS'
  | 'TRANSPORT_DIR'
  | 'HEALTH_BODY'
  | 'NATURE_WEATHER'
  | 'WORKPLACE';

export type CommonParticleType =
  | 'ALL'
  | 'EUN_NEUN_I_GA'
  | 'EUL_REUL'
  | 'E_TIME_PLACE'
  | 'ESEO_ACTION_PLACE'
  | 'EURO_MEANS_DIR'
  | 'HAGO_WITH';

export interface KoreanCommonWord {
  id: number;
  word: string;
  romanization: string;
  meaning: string;
  meaningNepali: string;
  category:
    | 'GREETINGS'
    | 'NUMBERS'
    | 'WORKPLACE'
    | 'DAILY'
    | 'FOOD'
    | 'TRANSPORT'
    | 'HEALTH'
    | 'SHOPPING'
    | 'VERBS'
    | 'ADJECTIVES'
    | 'PRONOUNS'
    | 'ADVERBS'
    | 'NATURE';
  posOverride?: Exclude<CommonPOSFilter, 'ALL'>;
  nounTypeOverride?: Exclude<CommonNounSubType, 'ALL'>;
  particleOverride?: Exclude<CommonParticleType, 'ALL'>;
  particleTagOverride?: string;
  example?: string;
  exampleNepali?: string;
}

export interface CommonWordClassification {
  pos: Exclude<CommonPOSFilter, 'ALL'>;
  nounType?: Exclude<CommonNounSubType, 'ALL'>;
  particle: Exclude<CommonParticleType, 'ALL'>;
  particleTag: string;
}

export function classifyCommonWord(item: KoreanCommonWord): CommonWordClassification {
  if (item.posOverride) {
    return {
      pos: item.posOverride,
      nounType: item.nounTypeOverride,
      particle: item.particleOverride || 'EUN_NEUN_I_GA',
      particleTag:
        item.particleTagOverride ||
        (item.posOverride === 'PRONOUN'
          ? '은/는 · 이/가'
          : item.posOverride === 'ADVERB'
          ? '부사 (Adverb)'
          : item.posOverride === 'VERB'
          ? 'VST (Verb Stem)'
          : item.posOverride === 'ADJECTIVE'
          ? 'Adj Stem'
          : item.posOverride === 'EXPRESSION'
          ? 'Expression'
          : '은/는 · 을/를'),
    };
  }
  if (item.category === 'PRONOUNS') {
    return { pos: 'PRONOUN', particle: 'EUN_NEUN_I_GA', particleTag: '은/는 · 이/가' };
  }
  if (item.category === 'ADVERBS' || item.id === 42) {
    return { pos: 'ADVERB', particle: 'EUN_NEUN_I_GA', particleTag: '부사 (Adverb)' };
  }
  if (item.category === 'GREETINGS') {
    return { pos: 'EXPRESSION', particle: 'EUN_NEUN_I_GA', particleTag: 'Expression' };
  }
  if (item.category === 'VERBS') {
    return { pos: 'VERB', particle: 'EUL_REUL', particleTag: 'VST (Verb Stem)' };
  }
  if (item.category === 'ADJECTIVES' || item.id === 210) {
    return { pos: 'ADJECTIVE', particle: 'EUN_NEUN_I_GA', particleTag: 'Adj Stem' };
  }
  if (item.category === 'NATURE') {
    return { pos: 'NOUN', nounType: 'NATURE_WEATHER', particle: 'EUN_NEUN_I_GA', particleTag: '이/가 · 에' };
  }

  // Nouns classified by sub-type & primary particle usage
  if (item.id >= 109 && item.id <= 121) {
    return { pos: 'NOUN', nounType: 'PLACES', particle: 'ESEO_ACTION_PLACE', particleTag: '에 / 에서' };
  }
  if ([61, 62, 63, 190, 191, 198, 199, 200, 225].includes(item.id)) {
    return { pos: 'NOUN', nounType: 'PLACES', particle: 'ESEO_ACTION_PLACE', particleTag: '에 / 에서' };
  }
  if ([148, 156, 157, 158, 159].includes(item.id)) {
    return { pos: 'NOUN', nounType: 'FRUITS_VEG', particle: 'EUL_REUL', particleTag: '을 / 를' };
  }
  if (item.category === 'FOOD') {
    return { pos: 'NOUN', nounType: 'FOOD_DRINK', particle: 'EUL_REUL', particleTag: '을 / 를' };
  }
  if (item.category === 'NUMBERS') {
    return {
      pos: 'NOUN',
      nounType: 'TIME_NUMBERS',
      particle: item.id >= 39 ? 'E_TIME_PLACE' : 'EUN_NEUN_I_GA',
      particleTag: item.id >= 39 ? '에 / 부터~까지' : '개 / 명 (Counter)',
    };
  }
  if ([64, 65, 66, 101, 102, 103, 104, 105, 106, 107, 108, 122, 123, 215].includes(item.id)) {
    return { pos: 'NOUN', nounType: 'PEOPLE', particle: 'HAGO_WITH', particleTag: '은/는 · 하고' };
  }
  if (item.category === 'TRANSPORT') {
    return { pos: 'NOUN', nounType: 'TRANSPORT_DIR', particle: 'EURO_MEANS_DIR', particleTag: '(으)로 / 에' };
  }
  if (item.category === 'HEALTH') {
    return { pos: 'NOUN', nounType: 'HEALTH_BODY', particle: 'EUN_NEUN_I_GA', particleTag: '이/가 · 을/를' };
  }
  if (item.category === 'WORKPLACE') {
    if ([69, 70, 71, 72, 73, 74, 75, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100].includes(item.id)) {
      return { pos: 'NOUN', nounType: 'OBJECTS', particle: 'EUL_REUL', particleTag: '을/를 · (으)로' };
    }
    return { pos: 'NOUN', nounType: 'WORKPLACE', particle: 'EUN_NEUN_I_GA', particleTag: '은/는 · 에' };
  }
  // Remaining DAILY items (124–140) are Objects
  return { pos: 'NOUN', nounType: 'OBJECTS', particle: 'EUL_REUL', particleTag: '을 / 를' };
}

export const KOREAN_300_COMMON_WORDS: KoreanCommonWord[] = [
  // ── 1. GREETINGS & ESSENTIAL COURTESY (1–25) ──
  { id: 1, word: '안녕하세요', romanization: 'Annyeong-haseyo', meaning: 'Hello / How are you?', meaningNepali: 'नमस्ते / हालखबर के छ?', category: 'GREETINGS' },
  { id: 2, word: '감사합니다', romanization: 'Gamsa-hamnida', meaning: 'Thank you (formal)', meaningNepali: 'धन्यवाद (औपचारिक)', category: 'GREETINGS' },
  { id: 3, word: '고맙습니다', romanization: 'Gomap-seumnida', meaning: 'Thank you', meaningNepali: 'धन्यवाद', category: 'GREETINGS' },
  { id: 4, word: '죄송합니다', romanization: 'Joesong-hamnida', meaning: 'I am sorry (formal)', meaningNepali: 'माफ गर्नुहोस् (औपचारिक)', category: 'GREETINGS' },
  { id: 5, word: '미안합니다', romanization: 'Mian-hamnida', meaning: 'I am sorry', meaningNepali: 'माफ गर्नुहोस्', category: 'GREETINGS' },
  { id: 6, word: '안녕히 계세요', romanization: 'Annyeong-hi gyeseyo', meaning: 'Goodbye (to person staying)', meaningNepali: 'राम्रोसँग बस्नुहोस्', category: 'GREETINGS' },
  { id: 7, word: '안녕히 가세요', romanization: 'Annyeong-hi gaseyo', meaning: 'Goodbye (to person leaving)', meaningNepali: 'राम्रोसँग जानुहोस्', category: 'GREETINGS' },
  { id: 8, word: '처음 뵙겠습니다', romanization: 'Cheoeum boep-gesseumnida', meaning: 'Nice to meet you (first time)', meaningNepali: 'तपाईंलाई भेटेर खुसी लाग्यो (पहिलो पटक)', category: 'GREETINGS' },
  { id: 9, word: '반갑습니다', romanization: 'Ban-gap-seumnida', meaning: 'Glad to meet you', meaningNepali: 'भेटेर खुसी लाग्यो', category: 'GREETINGS' },
  { id: 10, word: '네 / 예', romanization: 'Ne / Ye', meaning: 'Yes', meaningNepali: 'हजुर / हो', category: 'GREETINGS' },
  { id: 11, word: '아니요', romanization: 'Aniyo', meaning: 'No', meaningNepali: 'होइन / छैन', category: 'GREETINGS' },
  { id: 12, word: '괜찮아요', romanization: 'Gwaenchan-ayo', meaning: 'It is okay / I am fine', meaningNepali: 'ठिकै छ / केही फरक पर्दैन', category: 'GREETINGS' },
  { id: 13, word: '수고하셨습니다', romanization: 'Sugo-hasyeosseumnida', meaning: 'Thank you for your hard work', meaningNepali: 'कडा परिश्रमको लागि धन्यवाद', category: 'GREETINGS' },
  { id: 14, word: '실례합니다', romanization: 'Sillye-hamnida', meaning: 'Excuse me', meaningNepali: 'क्षमा गर्नुहोस् / सुन्नुहोस् त', category: 'GREETINGS' },
  { id: 15, word: '어머나 / 세상에', romanization: 'Eomena / Sesang-e', meaning: 'Oh my goodness!', meaningNepali: 'अरे बाफ रे!', category: 'GREETINGS' },
  { id: 16, word: '주말 잘 보내세요', romanization: 'Jumal jal bonaeseyo', meaning: 'Have a good weekend', meaningNepali: 'सप्ताहन्त राम्रोसँग बिताउनुहोस्', category: 'GREETINGS' },
  { id: 17, word: '축하합니다', romanization: 'Chuk-ha-hamnida', meaning: 'Congratulations', meaningNepali: 'बधाई छ', category: 'GREETINGS' },
  { id: 18, word: '어서 오세요', romanization: 'Eoseo oseyo', meaning: 'Welcome!', meaningNepali: 'स्वागत छ!', category: 'GREETINGS' },
  { id: 19, word: '잘 부탁드립니다', romanization: 'Jal bu-tak-deurimnida', meaning: 'Please treat me well', meaningNepali: 'कृपया राम्रो सहयोग गर्नुहोला', category: 'GREETINGS' },
  { id: 20, word: '또 만나요', romanization: 'Tto mannayo', meaning: 'See you again', meaningNepali: 'फेरि भेटौँला', category: 'GREETINGS' },
  { id: 21, word: '잘 자요', romanization: 'Jal jayo', meaning: 'Good night', meaningNepali: 'शुभ रात्री', category: 'GREETINGS' },
  { id: 22, word: '좋은 아침입니다', romanization: 'Joheun achim-imnida', meaning: 'Good morning', meaningNepali: 'शुभ प्रभात', category: 'GREETINGS' },
  { id: 23, word: '맛있게 드세요', romanization: 'Masitge deuseyo', meaning: 'Bon appetit / Enjoy your meal', meaningNepali: 'मीठो गरी खानुहोस्', category: 'GREETINGS' },
  { id: 24, word: '잘 먹었습니다', romanization: 'Jal meogeosseumnida', meaning: 'Thank you for the meal', meaningNepali: 'मीठो खानाको लागि धन्यवाद', category: 'GREETINGS' },
  { id: 25, word: '오랜만이에요', romanization: 'Oraenman-ieyo', meaning: 'Long time no see', meaningNepali: 'धेरै समयपछि भेट भयो', category: 'GREETINGS' },

  // ── 2. NUMBERS & TIME (26–60) ──
  { id: 26, word: '하나 / 일', romanization: 'Hana / Il', meaning: 'One (1)', meaningNepali: 'एक (१)', category: 'NUMBERS' },
  { id: 27, word: '둘 / 이', romanization: 'Dul / I', meaning: 'Two (2)', meaningNepali: 'दुई (२)', category: 'NUMBERS' },
  { id: 28, word: '셋 / 삼', romanization: 'Set / Sam', meaning: 'Three (3)', meaningNepali: 'तीन (३)', category: 'NUMBERS' },
  { id: 29, word: '넷 / 사', romanization: 'Net / Sa', meaning: 'Four (4)', meaningNepali: 'चार (४)', category: 'NUMBERS' },
  { id: 30, word: '다섯 / 오', romanization: 'Daseot / O', meaning: 'Five (5)', meaningNepali: 'पाँच (५)', category: 'NUMBERS' },
  { id: 31, word: '여섯 / 육', romanization: 'Yeoseot / Yuk', meaning: 'Six (6)', meaningNepali: 'छ (६)', category: 'NUMBERS' },
  { id: 32, word: '일곱 / 칠', romanization: 'Ilgop / Chil', meaning: 'Seven (7)', meaningNepali: 'सात (७)', category: 'NUMBERS' },
  { id: 33, word: '여덟 / 팔', romanization: 'Yeodeol / Pal', meaning: 'Eight (8)', meaningNepali: 'आठ (८)', category: 'NUMBERS' },
  { id: 34, word: '아홉 / 구', romanization: 'Ahop / Gu', meaning: 'Nine (9)', meaningNepali: 'नौ (९)', category: 'NUMBERS' },
  { id: 35, word: '열 / 십', romanization: 'Yeol / Sip', meaning: 'Ten (10)', meaningNepali: 'दस (१०)', category: 'NUMBERS' },
  { id: 36, word: '백', romanization: 'Baek', meaning: 'Hundred (100)', meaningNepali: 'सय (१००)', category: 'NUMBERS' },
  { id: 37, word: '천', romanization: 'Cheon', meaning: 'Thousand (1,000)', meaningNepali: 'हजार (१,०००)', category: 'NUMBERS' },
  { id: 38, word: '만', romanization: 'Man', meaning: 'Ten Thousand (10,000)', meaningNepali: 'दस हजार (१०,०००)', category: 'NUMBERS' },
  { id: 39, word: '오늘', romanization: 'Oneul', meaning: 'Today', meaningNepali: 'आज', category: 'NUMBERS' },
  { id: 40, word: '내일', romanization: 'Naeil', meaning: 'Tomorrow', meaningNepali: 'भोलि', category: 'NUMBERS' },
  { id: 41, word: '어제', romanization: 'Eoje', meaning: 'Yesterday', meaningNepali: 'हिजो', category: 'NUMBERS' },
  { id: 42, word: '지금', romanization: 'Jigeum', meaning: 'Now', meaningNepali: 'अहिले', category: 'NUMBERS' },
  { id: 43, word: '아침', romanization: 'Achim', meaning: 'Morning / Breakfast', meaningNepali: 'बिहान / बिहानको खाना', category: 'NUMBERS' },
  { id: 44, word: '점심', romanization: 'Jeomsim', meaning: 'Afternoon / Lunch', meaningNepali: 'दिउँसो / दिउँसोको खाना', category: 'NUMBERS' },
  { id: 45, word: '저녁', romanization: 'Jeonyeok', meaning: 'Evening / Dinner', meaningNepali: 'साँझ / बेलुकाको खाना', category: 'NUMBERS' },
  { id: 46, word: '새벽', romanization: 'Saebyeok', meaning: 'Dawn / Early morning', meaningNepali: 'प्रत्युष / मिर्मिरे बिहान', category: 'NUMBERS' },
  { id: 47, word: '월요일', romanization: 'Woryoil', meaning: 'Monday', meaningNepali: 'सोमबार', category: 'NUMBERS' },
  { id: 48, word: '화요일', romanization: 'Hwayoil', meaning: 'Tuesday', meaningNepali: 'मंगलबार', category: 'NUMBERS' },
  { id: 49, word: '수요일', romanization: 'Suyoil', meaning: 'Wednesday', meaningNepali: 'बुधबार', category: 'NUMBERS' },
  { id: 50, word: '목요일', romanization: 'Mokyoil', meaning: 'Thursday', meaningNepali: 'बिहीबार', category: 'NUMBERS' },
  { id: 51, word: '금요일', romanization: 'Geumyoil', meaning: 'Friday', meaningNepali: 'शुक्रबार', category: 'NUMBERS' },
  { id: 52, word: '토요일', romanization: 'Toyoil', meaning: 'Saturday', meaningNepali: 'शनिबार', category: 'NUMBERS' },
  { id: 53, word: '일요일', romanization: 'Iryoil', meaning: 'Sunday', meaningNepali: 'आइतबार', category: 'NUMBERS' },
  { id: 54, word: '이번 주', romanization: 'Ibeon ju', meaning: 'This week', meaningNepali: 'यो हप्ता', category: 'NUMBERS' },
  { id: 55, word: '다음 주', romanization: 'Da-eum ju', meaning: 'Next week', meaningNepali: 'आउने हप्ता', category: 'NUMBERS' },
  { id: 56, word: '지난 주', romanization: 'Jinan ju', meaning: 'Last week', meaningNepali: 'गएको हप्ता', category: 'NUMBERS' },
  { id: 57, word: '올해 / 금년', romanization: 'Olhae / Geumnyeon', meaning: 'This year', meaningNepali: 'यो वर्ष', category: 'NUMBERS' },
  { id: 58, word: '내년', romanization: 'Naenyeon', meaning: 'Next year', meaningNepali: 'आउने वर्ष', category: 'NUMBERS' },
  { id: 59, word: '작년', romanization: 'Jangnyeon', meaning: 'Last year', meaningNepali: 'गएको वर्ष', category: 'NUMBERS' },
  { id: 60, word: '시 / 분 / 초', romanization: 'Si / Bun / Cho', meaning: 'Hour / Minute / Second', meaningNepali: 'बजे / मिनेट / सेकेन्ड', category: 'NUMBERS' },

  // ── 3. WORKPLACE & EPS SAFETY (61–100) ──
  { id: 61, word: '공장', romanization: 'Gongjang', meaning: 'Factory', meaningNepali: 'कारखाना / फ्याक्ट्री', category: 'WORKPLACE' },
  { id: 62, word: '회사', romanization: 'Hoesa', meaning: 'Company / Office', meaningNepali: 'कम्पनी / कार्यालय', category: 'WORKPLACE' },
  { id: 63, word: '작업장', romanization: 'Jageopjang', meaning: 'Worksite / Workplace', meaningNepali: 'कार्यस्थल', category: 'WORKPLACE' },
  { id: 64, word: '사장님', romanization: 'Sajangnim', meaning: 'Company President / Boss', meaningNepali: 'साहुजी / मालिक', category: 'WORKPLACE' },
  { id: 65, word: '반장님', romanization: 'Banjangnim', meaning: 'Foreman / Supervisor', meaningNepali: 'फोरम्यान / क्याप्टेन', category: 'WORKPLACE' },
  { id: 66, word: '동료', romanization: 'Dongryeo', meaning: 'Co-worker / Colleague', meaningNepali: 'सहकर्मी', category: 'WORKPLACE' },
  { id: 67, word: '월급', romanization: 'Wolgeup', meaning: 'Monthly Salary', meaningNepali: 'मासिक तलब', category: 'WORKPLACE' },
  { id: 68, word: '수당', romanization: 'Sudang', meaning: 'Allowance / Bonus pay', meaningNepali: 'भत्ता / अतिरिक्त पैसा', category: 'WORKPLACE' },
  { id: 69, word: '안전모', romanization: 'Anjeonmo', meaning: 'Safety Helmet', meaningNepali: 'सुरक्षा टोपी (हेल्मेट)', category: 'WORKPLACE' },
  { id: 70, word: '안전화', romanization: 'Anjeonhwa', meaning: 'Safety Shoes', meaningNepali: 'सुरक्षा जुत्ता', category: 'WORKPLACE' },
  { id: 71, word: '보호구', romanization: 'Bohogu', meaning: 'Protective Equipment', meaningNepali: 'सुरक्षात्मक उपकरणहरू', category: 'WORKPLACE' },
  { id: 72, word: '마스크', romanization: 'Maseukeu', meaning: 'Face Mask', meaningNepali: 'मास्क', category: 'WORKPLACE' },
  { id: 73, word: '장갑', romanization: 'Janggap', meaning: 'Gloves', meaningNepali: 'पन्जा', category: 'WORKPLACE' },
  { id: 74, word: '기계', romanization: 'Gigye', meaning: 'Machine / Machinery', meaningNepali: 'मेसिन / उपकरण', category: 'WORKPLACE' },
  { id: 75, word: '스위치', romanization: 'Seuwichi', meaning: 'Switch', meaningNepali: 'स्वीच', category: 'WORKPLACE' },
  { id: 76, word: '위험', romanization: 'Wiheom', meaning: 'Danger / Hazardous', meaningNepali: 'खतरा / जोखिम', category: 'WORKPLACE' },
  { id: 77, word: '주의', romanization: 'Jui', meaning: 'Caution / Warning', meaningNepali: 'सावधानी', category: 'WORKPLACE' },
  { id: 78, word: '금지', romanization: 'Geumji', meaning: 'Prohibition / Forbidden', meaningNepali: 'निषेध / मनाही', category: 'WORKPLACE' },
  { id: 79, word: '비상구', romanization: 'Bisang-gu', meaning: 'Emergency Exit', meaningNepali: 'आकस्मिक निकास', category: 'WORKPLACE' },
  { id: 80, word: '소화기', romanization: 'Sohwagi', meaning: 'Fire Extinguisher', meaningNepali: 'अग्निशामक यन्त्र', category: 'WORKPLACE' },
  { id: 81, word: '사고', romanization: 'Sago', meaning: 'Accident', meaningNepali: 'दुर्घटना', category: 'WORKPLACE' },
  { id: 82, word: '부상', romanization: 'Busang', meaning: 'Injury', meaningNepali: 'चोटपटक', category: 'WORKPLACE' },
  { id: 83, word: '휴가', romanization: 'Hyuga', meaning: 'Vacation / Leave', meaningNepali: 'बिदा', category: 'WORKPLACE' },
  { id: 84, word: '병가', romanization: 'Byeong-ga', meaning: 'Sick Leave', meaningNepali: 'बिरामी बिदा', category: 'WORKPLACE' },
  { id: 85, word: '잔업', romanization: 'Janeop', meaning: 'Overtime Work', meaningNepali: 'अतिरिक्त काम (ओभरटाइम)', category: 'WORKPLACE' },
  { id: 86, word: '야간 근무', romanization: 'Yagan geunmu', meaning: 'Night Shift Work', meaningNepali: 'रात्रिकालीन काम', category: 'WORKPLACE' },
  { id: 87, word: '퇴근', romanization: 'Toe-geun', meaning: 'Leaving work / Clocking out', meaningNepali: 'कामबाट छुट्टी', category: 'WORKPLACE' },
  { id: 88, word: '출근', romanization: 'Chul-geun', meaning: 'Going to work / Clocking in', meaningNepali: 'काममा उपस्थित हुनु', category: 'WORKPLACE' },
  { id: 89, word: '계약서', romanization: 'Geyakseo', meaning: 'Contract paper', meaningNepali: 'सम्झौता पत्र', category: 'WORKPLACE' },
  { id: 90, word: '비자', romanization: 'Bija', meaning: 'Visa', meaningNepali: 'भिसा', category: 'WORKPLACE' },
  { id: 91, word: '여권', romanization: 'Yeogwon', meaning: 'Passport', meaningNepali: 'राहदानी (पासपोर्ट)', category: 'WORKPLACE' },
  { id: 92, word: '신분증', romanization: 'Sinbunjeung', meaning: 'ID Card', meaningNepali: 'परिचयपत्र', category: 'WORKPLACE' },
  { id: 93, word: '외국인등록증', romanization: 'Oegug-in deungnokjeung', meaning: 'Alien Registration Card', meaningNepali: 'विदेशी दर्ता कार्ड', category: 'WORKPLACE' },
  { id: 94, word: '도구 / 공구', romanization: 'Dogu / Gong-gu', meaning: 'Tools / Hardware', meaningNepali: 'औजार / उपकरण', category: 'WORKPLACE' },
  { id: 95, word: '망치', romanization: 'Mangchi', meaning: 'Hammer', meaningNepali: 'हतौडा', category: 'WORKPLACE' },
  { id: 96, word: '드라이버', romanization: 'Deuraibeo', meaning: 'Screwdriver', meaningNepali: 'पेचकस (ड्राइभर)', category: 'WORKPLACE' },
  { id: 97, word: '펜치', romanization: 'Penchi', meaning: 'Pliers', meaningNepali: 'प्लायर्स (पिलास)', category: 'WORKPLACE' },
  { id: 98, word: '줄자', romanization: 'Julja', meaning: 'Measuring Tape', meaningNepali: 'नाप्ने टेप (फिता)', category: 'WORKPLACE' },
  { id: 99, word: '사다리', romanization: 'Sadari', meaning: 'Ladder', meaningNepali: 'भर्याङ', category: 'WORKPLACE' },
  { id: 100, word: '박스 / 상자', romanization: 'Bakseu / Sangja', meaning: 'Box / Carton', meaningNepali: 'बाकस / कार्टुन', category: 'WORKPLACE' },

  // ── 4. DAILY LIFE & PEOPLE (101–140) ──
  { id: 101, word: '사람', romanization: 'Saram', meaning: 'Person / Human', meaningNepali: 'मानिस / व्यक्ति', category: 'DAILY' },
  { id: 102, word: '친구', romanization: 'Chingu', meaning: 'Friend', meaningNepali: 'साथी', category: 'DAILY' },
  { id: 103, word: '가족', romanization: 'Gajok', meaning: 'Family', meaningNepali: 'परिवार', category: 'DAILY' },
  { id: 104, word: '아버지', romanization: 'Abeoji', meaning: 'Father', meaningNepali: 'बुबा', category: 'DAILY' },
  { id: 105, word: '어머니', romanization: 'Eomeoni', meaning: 'Mother', meaningNepali: 'आमा', category: 'DAILY' },
  { id: 106, word: '형 / 오빠', romanization: 'Hyeong / Oppa', meaning: 'Older brother', meaningNepali: 'दाजु', category: 'DAILY' },
  { id: 107, word: '누나 / 언니', romanization: 'Nuna / Eonni', meaning: 'Older sister', meaningNepali: 'दिदी', category: 'DAILY' },
  { id: 108, word: '동생', romanization: 'Dongsaeng', meaning: 'Younger sibling', meaningNepali: 'भाइ / बहिनी', category: 'DAILY' },
  { id: 109, word: '집', romanization: 'Jip', meaning: 'House / Home', meaningNepali: 'घर', category: 'DAILY' },
  { id: 110, word: '기숙사', romanization: 'Gisuksa', meaning: 'Dormitory', meaningNepali: 'हस्टल / आवास', category: 'DAILY' },
  { id: 111, word: '방', romanization: 'Bang', meaning: 'Room', meaningNepali: 'कोठा', category: 'DAILY' },
  { id: 112, word: '화장실', romanization: 'Hwajangsil', meaning: 'Restroom / Bathroom', meaningNepali: 'शौचालय', category: 'DAILY' },
  { id: 113, word: '식당', romanization: 'Sikdang', meaning: 'Restaurant / Cafeteria', meaningNepali: 'रेस्टुरेन्ट / भोजनालय', category: 'DAILY' },
  { id: 114, word: '병원', romanization: 'Byeong-won', meaning: 'Hospital / Clinic', meaningNepali: 'अस्पताल', category: 'DAILY' },
  { id: 115, word: '약국', romanization: 'Yakguk', meaning: 'Pharmacy', meaningNepali: 'औषधी पसल', category: 'DAILY' },
  { id: 116, word: '은행', romanization: 'Eunhaeng', meaning: 'Bank', meaningNepali: 'बैंक', category: 'DAILY' },
  { id: 117, word: '우체국', romanization: 'Ucheguk', meaning: 'Post Office', meaningNepali: 'हुलाक कार्यालय', category: 'DAILY' },
  { id: 118, word: '시장', romanization: 'Sijang', meaning: 'Market', meaningNepali: 'बजार', category: 'DAILY' },
  { id: 119, word: '마트', romanization: 'Mateu', meaning: 'Mart / Supermarket', meaningNepali: 'मार्केट / सुपरमार्केट', category: 'DAILY' },
  { id: 120, word: '편의점', romanization: 'Pyeon-uijeom', meaning: 'Convenience Store', meaningNepali: 'दैनिक उपभोग्य पसल', category: 'DAILY' },
  { id: 121, word: '학교', romanization: 'Hakgyo', meaning: 'School', meaningNepali: 'विद्यालय (स्कूल)', category: 'DAILY' },
  { id: 122, word: '선생님', romanization: 'Seonsaengnim', meaning: 'Teacher / Master', meaningNepali: 'शिक्षक / गुरु', category: 'DAILY' },
  { id: 123, word: '학생', romanization: 'Haksaeng', meaning: 'Student', meaningNepali: 'विद्यार्थी', category: 'DAILY' },
  { id: 124, word: '책', romanization: 'Chaek', meaning: 'Book', meaningNepali: 'किताब', category: 'DAILY' },
  { id: 125, word: '공책', romanization: 'Gongchaek', meaning: 'Notebook', meaningNepali: 'कपी / अभ्यास पुस्तिका', category: 'DAILY' },
  { id: 126, word: '볼펜 / 연필', romanization: 'Bolpen / Yeonpil', meaning: 'Pen / Pencil', meaningNepali: 'कलम / सिसाकलम', category: 'DAILY' },
  { id: 127, word: '시계', romanization: 'Sigye', meaning: 'Clock / Watch', meaningNepali: 'घडी', category: 'DAILY' },
  { id: 128, word: '지갑', romanization: 'Jigap', meaning: 'Wallet / Purse', meaningNepali: 'वॉलेट / वालेट', category: 'DAILY' },
  { id: 129, word: '가방', romanization: 'Gabang', meaning: 'Bag / Backpack', meaningNepali: 'झोला (बैग)', category: 'DAILY' },
  { id: 130, word: '휴대폰 / 스마트폰', romanization: 'Hyudaepon / Seumateupon', meaning: 'Mobile phone', meaningNepali: 'मोबाइल फोन', category: 'DAILY' },
  { id: 131, word: '컴퓨터', romanization: 'Keompyuteo', meaning: 'Computer', meaningNepali: 'कंप्यूटर', category: 'DAILY' },
  { id: 132, word: '옷', romanization: 'Ot', meaning: 'Clothes / Clothing', meaningNepali: 'कपडा', category: 'DAILY' },
  { id: 133, word: '신발', romanization: 'Sinbal', meaning: 'Shoes', meaningNepali: 'जुत्ता', category: 'DAILY' },
  { id: 134, word: '모자', romanization: 'Moja', meaning: 'Hat / Cap', meaningNepali: 'टोपी', category: 'DAILY' },
  { id: 135, word: '안경', romanization: 'Angyeong', meaning: 'Eyeglasses', meaningNepali: 'चश्मा', category: 'DAILY' },
  { id: 136, word: '우산', romanization: 'Usan', meaning: 'Umbrella', meaningNepali: 'छाता', category: 'DAILY' },
  { id: 137, word: '수건', romanization: 'Su-geon', meaning: 'Towel', meaningNepali: 'तौलिया', category: 'DAILY' },
  { id: 138, word: '비누', romanization: 'Binu', meaning: 'Soap', meaningNepali: 'साबुन', category: 'DAILY' },
  { id: 139, word: '치약 / 칫솔', romanization: 'Chiyak / Chitsol', meaning: 'Toothpaste / Toothbrush', meaningNepali: 'मञ्जन / ब्रस', category: 'DAILY' },
  { id: 140, word: '휴지', romanization: 'Hyuji', meaning: 'Tissue paper', meaningNepali: 'टिस्यु पेपर', category: 'DAILY' },

  // ── 5. FOOD & DRINK (141–175) ──
  { id: 141, word: '밥', romanization: 'Bap', meaning: 'Cooked Rice / Meal', meaningNepali: 'भात / खाना', category: 'FOOD' },
  { id: 142, word: '물', romanization: 'Mul', meaning: 'Water', meaningNepali: 'पानी', category: 'FOOD' },
  { id: 143, word: '고기', romanization: 'Gogi', meaning: 'Meat', meaningNepali: 'मासु', category: 'FOOD' },
  { id: 144, word: '돼지고기', romanization: 'Dwaejigogi', meaning: 'Pork', meaningNepali: 'सुँगुरको मासु', category: 'FOOD' },
  { id: 145, word: '소고기', romanization: 'Sogogi', meaning: 'Beef', meaningNepali: 'गाईको मासु', category: 'FOOD' },
  { id: 146, word: '닭고기', romanization: 'Dakgogi', meaning: 'Chicken Meat', meaningNepali: 'कुखुराको मासु', category: 'FOOD' },
  { id: 147, word: '생선', romanization: 'Saengseon', meaning: 'Fish', meaningNepali: 'माछा', category: 'FOOD' },
  { id: 148, word: '채소 / 야채', romanization: 'Chaeso / Yachae', meaning: 'Vegetable', meaningNepali: 'सागपात / तरकारी', category: 'FOOD' },
  { id: 149, word: '김치', romanization: 'Kimchi', meaning: 'Kimchi (Fermented cabbage)', meaningNepali: 'किम्ची (कोरियाली अचार)', category: 'FOOD' },
  { id: 150, word: '라면', romanization: 'Ramyeon', meaning: 'Instant Noodles (Ramen)', meaningNepali: 'चाउचाउ / चाउमिन', category: 'FOOD' },
  { id: 151, word: '빵', romanization: 'Ppang', meaning: 'Bread', meaningNepali: 'पाउरोटी', category: 'FOOD' },
  { id: 152, word: '계란 / 달걀', romanization: 'Gyeran / Dalgyal', meaning: 'Egg', meaningNepali: 'अण्डा', category: 'FOOD' },
  { id: 153, word: '우유', romanization: 'Uyu', meaning: 'Milk', meaningNepali: 'दूध', category: 'FOOD' },
  { id: 154, word: '커피', romanization: 'Keopi', meaning: 'Coffee', meaningNepali: 'कॉफी', category: 'FOOD' },
  { id: 155, word: '차', romanization: 'Cha', meaning: 'Tea', meaningNepali: 'चिया', category: 'FOOD' },
  { id: 156, word: '과일', romanization: 'Gwail', meaning: 'Fruit', meaningNepali: 'फलफूल', category: 'FOOD' },
  { id: 157, word: '사과', romanization: 'Sagwa', meaning: 'Apple', meaningNepali: 'स्याउ', category: 'FOOD' },
  { id: 158, word: '바나나', romanization: 'Banana', meaning: 'Banana', meaningNepali: 'केरा', category: 'FOOD' },
  { id: 159, word: '수박', romanization: 'Subak', meaning: 'Watermelon', meaningNepali: 'खरबुजा', category: 'FOOD' },
  { id: 160, word: '소금', romanization: 'Sogeum', meaning: 'Salt', meaningNepali: 'नुन', category: 'FOOD' },
  { id: 161, word: '설탕', romanization: 'Seoltang', meaning: 'Sugar', meaningNepali: 'चिनी', category: 'FOOD' },
  { id: 162, word: '간장', romanization: 'Ganjang', meaning: 'Soy sauce', meaningNepali: 'सोया सस', category: 'FOOD' },
  { id: 163, word: '고추장', romanization: 'Gochujang', meaning: 'Red chili paste', meaningNepali: 'खुर्सानीको पेस्ट', category: 'FOOD' },
  { id: 164, word: '기름', romanization: 'Gireum', meaning: 'Oil / Cooking oil', meaningNepali: 'तेल', category: 'FOOD' },
  { id: 165, word: '국 / 찌개', romanization: 'Guk / Jjigae', meaning: 'Soup / Stew', meaningNepali: 'झोल (सूप) / स्ट्यु', category: 'FOOD' },
  { id: 166, word: '불고기', romanization: 'Bulgogi', meaning: 'Grilled marinated meat', meaningNepali: 'बुल्गोगी (कोरियाली मासु डिश)', category: 'FOOD' },
  { id: 167, word: '비빔밥', romanization: 'Bibimbap', meaning: 'Mixed rice with veggies', meaningNepali: 'बिबिम्बाप (मिश्रित भात)', category: 'FOOD' },
  { id: 168, word: '만두', romanization: 'Mandu', meaning: 'Dumplings (Momo)', meaningNepali: 'ममो / डम्पलिंग', category: 'FOOD' },
  { id: 169, word: '음료수', romanization: 'Eumryosu', meaning: 'Beverage / Soft drink', meaningNepali: 'पेय पदार्थ (सफ्ट ड्रिंक)', category: 'FOOD' },
  { id: 170, word: '술 / 맥주 / 소주', romanization: 'Sul / Maekju / Soju', meaning: 'Alcohol / Beer / Soju', meaningNepali: 'रक्सी / बियर / सोजु', category: 'FOOD' },
  { id: 171, word: '숟가락', romanization: 'Sutgarak', meaning: 'Spoon', meaningNepali: 'चम्चा', category: 'FOOD' },
  { id: 172, word: '젓가락', romanization: 'Jeotgarak', meaning: 'Chopsticks', meaningNepali: 'चोपस्टिक्स (काँटा सट्टा)', category: 'FOOD' },
  { id: 173, word: '그릇', romanization: 'Geureot', meaning: 'Bowl / Dish', meaningNepali: 'बाटुलो (कटोरा / कचौरा)', category: 'FOOD' },
  { id: 174, word: '컵', romanization: 'Keop', meaning: 'Cup / Glass', meaningNepali: 'कप / गिलास', category: 'FOOD' },
  { id: 175, word: '메뉴판', romanization: 'Menyupan', meaning: 'Menu card', meaningNepali: 'मेनु कार्ड', category: 'FOOD' },

  // ── 6. TRANSPORT & DIRECTIONS (176–205) ──
  { id: 176, word: '차 / 자동차', romanization: 'Cha / Jadongcha', meaning: 'Car / Automobile', meaningNepali: 'गाडी / कार', category: 'TRANSPORT' },
  { id: 177, word: '버스', romanization: 'Beoseu', meaning: 'Bus', meaningNepali: 'बस', category: 'TRANSPORT' },
  { id: 178, word: '지하철', romanization: 'Jihacheol', meaning: 'Subway / Metro', meaningNepali: 'सबवे / भूमिगत रेल', category: 'TRANSPORT' },
  { id: 179, word: '기차', romanization: 'Gicha', meaning: 'Train', meaningNepali: 'रेलगाडी', category: 'TRANSPORT' },
  { id: 180, word: '택시', romanization: 'Taeksi', meaning: 'Taxi', meaningNepali: 'ट्याक्सी', category: 'TRANSPORT' },
  { id: 181, word: '비행기', romanization: 'Bihaenggi', meaning: 'Airplane', meaningNepali: 'हवाईजहाज', category: 'TRANSPORT' },
  { id: 182, word: '자전거', romanization: 'Jajeongeor', meaning: 'Bicycle', meaningNepali: 'साइकल', category: 'TRANSPORT' },
  { id: 183, word: '길', romanization: 'Gil', meaning: 'Road / Way / Path', meaningNepali: 'बाटो / सडक', category: 'TRANSPORT' },
  { id: 184, word: '위 / 아래', romanization: 'Wi / Arae', meaning: 'Above / Below', meaningNepali: 'माथि / तल', category: 'TRANSPORT' },
  { id: 185, word: '앞 / 뒤', romanization: 'Ap / Dwi', meaning: 'Front / Behind', meaningNepali: 'अगाडि / पछाडि', category: 'TRANSPORT' },
  { id: 186, word: '왼쪽 / 오른쪽', romanization: 'Oenjjok / Oreunjjok', meaning: 'Left / Right', meaningNepali: 'बायाँ / दायाँ', category: 'TRANSPORT' },
  { id: 187, word: '옆 / 근처', romanization: 'Yeop / Geuncheo', meaning: 'Beside / Nearby', meaningNepali: 'छेउमा / नजिक', category: 'TRANSPORT' },
  { id: 188, word: '직진', romanization: 'Jikjin', meaning: 'Go Straight', meaningNepali: 'सिधा अगाडि जानुहोस्', category: 'TRANSPORT' },
  { id: 189, word: '건너편', romanization: 'Geonneoppyeon', meaning: 'Across the street', meaningNepali: 'बाटो पारि', category: 'TRANSPORT' },
  { id: 190, word: '정류장', romanization: 'Jeongryujang', meaning: 'Bus Stop', meaningNepali: 'बस स्टप', category: 'TRANSPORT' },
  { id: 191, word: '역', romanization: 'Yeok', meaning: 'Train Station', meaningNepali: 'रेल स्टेशन', category: 'TRANSPORT' },
  { id: 192, word: '표', romanization: 'Pyo', meaning: 'Ticket', meaningNepali: 'टिकट', category: 'TRANSPORT' },
  { id: 193, word: '요금', romanization: 'Yogeum', meaning: 'Fare / Fee', meaningNepali: 'भाडा / शुल्क', category: 'TRANSPORT' },
  { id: 194, word: '지도', romanization: 'Jido', meaning: 'Map', meaningNepali: 'मानचित्र / नक्सा', category: 'TRANSPORT' },
  { id: 195, word: '위치', romanization: 'Wichi', meaning: 'Location', meaningNepali: 'स्थान / ठेगाना', category: 'TRANSPORT' },
  { id: 196, word: '신호등', romanization: 'Sinhodeung', meaning: 'Traffic Light', meaningNepali: 'ट्राफिक लाइट', category: 'TRANSPORT' },
  { id: 197, word: '횡단보도', romanization: 'Hoengdanbodo', meaning: 'Crosswalk / Zebra crossing', meaningNepali: 'जेब्रा क्रसिङ', category: 'TRANSPORT' },
  { id: 198, word: '주차장', romanization: 'Juchajang', meaning: 'Parking lot', meaningNepali: 'पार्किङ स्थल', category: 'TRANSPORT' },
  { id: 199, word: '공항', romanization: 'Gonghang', meaning: 'Airport', meaningNepali: 'हवाईअड्डा (एयरपोर्ट)', category: 'TRANSPORT' },
  { id: 200, word: '터미널', romanization: 'Teomineol', meaning: 'Bus Terminal', meaningNepali: 'बस पार्क (टर्मिनल)', category: 'TRANSPORT' },
  { id: 201, word: '교통카드', romanization: 'Gyotong-kadeu', meaning: 'Transportation card (T-money)', meaningNepali: 'यातायात कार्ड', category: 'TRANSPORT' },
  { id: 202, word: '환승', romanization: 'Hwanseung', meaning: 'Transfer (bus/subway)', meaningNepali: 'गाडी परिवर्तन (ट्रान्सफर)', category: 'TRANSPORT' },
  { id: 203, word: '출구', romanization: 'Chulgu', meaning: 'Exit (station/building)', meaningNepali: 'निकास (एक्जिट)', category: 'TRANSPORT' },
  { id: 204, word: '입구', romanization: 'Ipgu', meaning: 'Entrance', meaningNepali: 'प्रवेशद्वार (इन्ट्रान्स)', category: 'TRANSPORT' },
  { id: 205, word: '엘리베이터', romanization: 'Ellibeiteo', meaning: 'Elevator', meaningNepali: 'लिफ्ट (लिफ्ट/एलिभेटर)', category: 'TRANSPORT' },

  // ── 7. HEALTH & BODY (206–230) ──
  { id: 206, word: '머리', romanization: 'Meori', meaning: 'Head / Hair', meaningNepali: 'टाउको / कपाल', category: 'HEALTH' },
  { id: 207, word: '눈 / 코 / 입', romanization: 'Nun / Ko / Ip', meaning: 'Eye / Nose / Mouth', meaningNepali: 'आँखा / नाक / मुख', category: 'HEALTH' },
  { id: 208, word: '손 / 발', romanization: 'Son / Bal', meaning: 'Hand / Foot', meaningNepali: 'हात / खुट्टा', category: 'HEALTH' },
  { id: 209, word: '배', romanization: 'Bae', meaning: 'Stomach / Belly', meaningNepali: 'पेट', category: 'HEALTH' },
  { id: 210, word: '아프다', romanization: 'Apeuda', meaning: 'To be sick / Hurt', meaningNepali: 'दुख्नु / बिरामी हुनु', category: 'HEALTH' },
  { id: 211, word: '열', romanization: 'Yeol', meaning: 'Fever', meaningNepali: 'ज्वरो', category: 'HEALTH' },
  { id: 212, word: '감기', romanization: 'Gamgi', meaning: 'Cold / Flu', meaningNepali: 'रुघाखोकी', category: 'HEALTH' },
  { id: 213, word: '약', romanization: 'Yak', meaning: 'Medicine', meaningNepali: 'औषधी', category: 'HEALTH' },
  { id: 214, word: '주사', romanization: 'Jusa', meaning: 'Injection / Shot', meaningNepali: 'सुई (इन्जेक्सन)', category: 'HEALTH' },
  { id: 215, word: '의사 / 간호사', romanization: 'Uisa / Ganhosa', meaning: 'Doctor / Nurse', meaningNepali: 'डाक्टर / नर्स', category: 'HEALTH' },
  { id: 216, word: '기침', romanization: 'Gichim', meaning: 'Cough', meaningNepali: 'खोकी', category: 'HEALTH' },
  { id: 217, word: '두통', romanization: 'Dutong', meaning: 'Headache', meaningNepali: 'टाउको दुखाइ', category: 'HEALTH' },
  { id: 218, word: '복통', romanization: 'Boktong', meaning: 'Stomachache', meaningNepali: 'पेट दुखाइ', category: 'HEALTH' },
  { id: 219, word: '치통', romanization: 'Chitong', meaning: 'Toothache', meaningNepali: 'दाँत दुखाइ', category: 'HEALTH' },
  { id: 220, word: '설사', romanization: 'Seolsa', meaning: 'Diarrhea', meaningNepali: 'झाडापखाला', category: 'HEALTH' },
  { id: 221, word: '소화제', romanization: 'Sohwaje', meaning: 'Digestive medicine', meaningNepali: 'पाचन औसधी', category: 'HEALTH' },
  { id: 222, word: '진통제', romanization: 'Jintongje', meaning: 'Painkiller', meaningNepali: 'पेनकिलर (दुखाइ कम गर्ने औषधी)', category: 'HEALTH' },
  { id: 223, word: '파스', romanization: 'Paseu', meaning: 'Pain relief patch', meaningNepali: 'पेन रिलिफ प्याच (पट्टी)', category: 'HEALTH' },
  { id: 224, word: '밴드 / 반창고', romanization: 'Baendeuu / Banchanggo', meaning: 'Band-aid / Adhesive plaster', meaningNepali: 'ब्यान्डेज / प्लास्टर', category: 'HEALTH' },
  { id: 225, word: '응급실', romanization: 'Eunggeupsil', meaning: 'Emergency Room (ER)', meaningNepali: 'आकस्मिक कक्ष (एमरजेन्सी)', category: 'HEALTH' },
  { id: 226, word: '피', romanization: 'Pi', meaning: 'Blood', meaningNepali: 'रगत', category: 'HEALTH' },
  { id: 227, word: '상처', romanization: 'Sangcheo', meaning: 'Wound / Cut', meaningNepali: 'घाउ / चोट', category: 'HEALTH' },
  { id: 228, word: '깁스', romanization: 'Gipseu', meaning: 'Cast (for broken bone)', meaningNepali: 'प्लास्टर (हाड भाँच्चिँदा)', category: 'HEALTH' },
  { id: 229, word: '몸살', romanization: 'Momsal', meaning: 'Body ache / Fatigue', meaningNepali: 'ज्यान दुख्ने समस्या', category: 'HEALTH' },
  { id: 230, word: '건강', romanization: 'Geongang', meaning: 'Health / Wellness', meaningNepali: 'स्वास्थ्य', category: 'HEALTH' },

  // ── 8. CORE VERBS (231–270) ──
  { id: 231, word: '가다', romanization: 'Gada', meaning: 'To go', meaningNepali: 'जानु', category: 'VERBS' },
  { id: 232, word: '오다', romanization: 'Oda', meaning: 'To come', meaningNepali: 'आउनु', category: 'VERBS' },
  { id: 233, word: '먹다', romanization: 'Meokda', meaning: 'To eat', meaningNepali: 'खाऊनु', category: 'VERBS' },
  { id: 234, word: '마시다', romanization: 'Masida', meaning: 'To drink', meaningNepali: 'पिउनु', category: 'VERBS' },
  { id: 235, word: '자다', romanization: 'Jada', meaning: 'To sleep', meaningNepali: 'सुत्नु', category: 'VERBS' },
  { id: 236, word: '일어나다', romanization: 'Ireonada', meaning: 'To wake up / Stand up', meaningNepali: 'उठ्नु', category: 'VERBS' },
  { id: 237, word: '일하다', romanization: 'Irhada', meaning: 'To work', meaningNepali: 'काम गर्नु', category: 'VERBS' },
  { id: 238, word: '쉬다', romanization: 'Swida', meaning: 'To rest / Take a break', meaningNepali: 'आराम गर्नु', category: 'VERBS' },
  { id: 239, word: '공부하다', romanization: 'Gongbuhada', meaning: 'To study', meaningNepali: 'अध्ययन गर्नु', category: 'VERBS' },
  { id: 240, word: '사다', romanization: 'Sada', meaning: 'To buy', meaningNepali: 'किन्नु', category: 'VERBS' },
  { id: 241, word: '팔다', romanization: 'Palda', meaning: 'To sell', meaningNepali: 'बेच्नु', category: 'VERBS' },
  { id: 242, word: '보다', romanization: 'Boda', meaning: 'To watch / See / Look', meaningNepali: 'हेर्नु / देख्नु', category: 'VERBS' },
  { id: 243, word: '듣다', romanization: 'Deutda', meaning: 'To listen / Hear', meaningNepali: 'सुन्नु', category: 'VERBS' },
  { id: 244, word: '말하다', romanization: 'Malhada', meaning: 'To speak / Talk', meaningNepali: 'बोल्नु / कुरा गर्नु', category: 'VERBS' },
  { id: 245, word: '읽다', romanization: 'Ikda', meaning: 'To read', meaningNepali: 'पढ्नु', category: 'VERBS' },
  { id: 246, word: '쓰다', romanization: 'Sseuda', meaning: 'To write / Use', meaningNepali: 'लेख्नु / प्रयोग गर्नु', category: 'VERBS' },
  { id: 247, word: '만나다', romanization: 'Mannada', meaning: 'To meet', meaningNepali: 'भेट्नु', category: 'VERBS' },
  { id: 248, word: '알다', romanization: 'Alda', meaning: 'To know / Understand', meaningNepali: 'थाहा पाउनु / बुझ्नु', category: 'VERBS' },
  { id: 249, word: '모르다', romanization: 'Moreuda', meaning: 'To not know', meaningNepali: 'थाहा नहुनु', category: 'VERBS' },
  { id: 250, word: '전화하다', romanization: 'Jeonhwahada', meaning: 'To make a phone call', meaningNepali: 'फोन गर्नु', category: 'VERBS' },
  { id: 251, word: '청소하다', romanization: 'Cheongsohada', meaning: 'To clean up', meaningNepali: 'सरसफाइ गर्नु', category: 'VERBS' },
  { id: 252, word: '빨래하다', romanization: 'Ppallaehada', meaning: 'To do laundry', meaningNepali: 'कपडा धुनु', category: 'VERBS' },
  { id: 253, word: '요리하다', romanization: 'Yorihada', meaning: 'To cook', meaningNepali: 'खाना पकाउनु', category: 'VERBS' },
  { id: 254, word: '기다리다', romanization: 'Gidarida', meaning: 'To wait', meaningNepali: 'पर्खनु', category: 'VERBS' },
  { id: 255, word: '돕다', romanization: 'Dopda', meaning: 'To help', meaningNepali: 'सहयोग गर्नु', category: 'VERBS' },
  { id: 256, word: '시작하다', romanization: 'Sijakhada', meaning: 'To start / Begin', meaningNepali: 'शुरु गर्नु', category: 'VERBS' },
  { id: 257, word: '끝나다', romanization: 'Kkeutnada', meaning: 'To finish / End', meaningNepali: 'सकिनु / समाप्त हुनु', category: 'VERBS' },
  { id: 258, word: '운전하다', romanization: 'Unjeonhada', meaning: 'To drive', meaningNepali: 'गाडी हाँक्नु (ड्राइभ गर्नु)', category: 'VERBS' },
  { id: 259, word: '운동하다', romanization: 'Undonghada', meaning: 'To exercise / Play sports', meaningNepali: 'व्यायाम गर्नु', category: 'VERBS' },
  { id: 260, word: '생각하다', romanization: 'Saenggakhada', meaning: 'To think', meaningNepali: 'सोच्नु', category: 'VERBS' },
  { id: 261, word: '질문하다', romanization: 'Jilmunhada', meaning: 'To ask a question', meaningNepali: 'प्रश्न सोध्नु', category: 'VERBS' },
  { id: 262, word: '대답하다', romanization: 'Daedaphada', meaning: 'To answer / Reply', meaningNepali: 'उत्तर दिनु', category: 'VERBS' },
  { id: 263, word: '주문하다', romanization: 'Jumunhada', meaning: 'To order (food/goods)', meaningNepali: 'अर्डर गर्नु', category: 'VERBS' },
  { id: 264, word: '계산하다', romanization: 'Gyesanhada', meaning: 'To pay / Calculate bill', meaningNepali: 'हिसाब गर्नु / बिल तिर्नु', category: 'VERBS' },
  { id: 265, word: '예약하다', romanization: 'Yeyakhada', meaning: 'To reserve / Book', meaningNepali: 'बुकिङ (रिजर्भ) गर्नु', category: 'VERBS' },
  { id: 266, word: '도착하다', romanization: 'Dochakhada', meaning: 'To arrive', meaningNepali: 'आइपुग्नु', category: 'VERBS' },
  { id: 267, word: '출발하다', romanization: 'Chulbalhada', meaning: 'To depart / Leave', meaningNepali: 'प्रस्थान गर्नु (हिँड्नु)', category: 'VERBS' },
  { id: 268, word: '타다', romanization: 'Tada', meaning: 'To ride / Board (vehicle)', meaningNepali: 'चढ्नु (बस/गाडी)', category: 'VERBS' },
  { id: 269, word: '내리다', romanization: 'Naerida', meaning: 'To get off / Disembark', meaningNepali: 'झर्नु (गाडीबाट)', category: 'VERBS' },
  { id: 270, word: '갈아타다', romanization: 'Garatada', meaning: 'To transfer / Change bus', meaningNepali: 'गाडी फेरेर चढ्नु', category: 'VERBS' },

  // ── 9. CORE ADJECTIVES (271–300) ──
  { id: 271, word: '크다', romanization: 'Keuda', meaning: 'To be big / Large', meaningNepali: 'ठूलो हुनु', category: 'ADJECTIVES' },
  { id: 272, word: '작다', romanization: 'Jakda', meaning: 'To be small', meaningNepali: 'सानो हुनु', category: 'ADJECTIVES' },
  { id: 273, word: '많다', romanization: 'Manhta', meaning: 'To be many / Much', meaningNepali: 'धेरै हुनु', category: 'ADJECTIVES' },
  { id: 274, word: '적다', romanization: 'Jeokda', meaning: 'To be few / Little', meaningNepali: 'थोरै हुनु', category: 'ADJECTIVES' },
  { id: 275, word: '좋다', romanization: 'Johda', meaning: 'To be good / Like', meaningNepali: 'राम्रो हुनु / मन पर्नु', category: 'ADJECTIVES' },
  { id: 276, word: '나쁘다', romanization: 'Nappeuda', meaning: 'To be bad', meaningNepali: 'नराम्रो हुनु', category: 'ADJECTIVES' },
  { id: 277, word: '빠르다', romanization: 'Ppareuda', meaning: 'To be fast / Quick', meaningNepali: 'छिटो हुनु', category: 'ADJECTIVES' },
  { id: 278, word: '느리다', romanization: 'Neurida', meaning: 'To be slow', meaningNepali: 'ढिलो हुनु', category: 'ADJECTIVES' },
  { id: 279, word: '덥다', romanization: 'Deopda', meaning: 'To be hot (weather)', meaningNepali: 'गर्मी हुनु', category: 'ADJECTIVES' },
  { id: 280, word: '춥다', romanization: 'Chupda', meaning: 'To be cold (weather)', meaningNepali: 'जाडो हुनु', category: 'ADJECTIVES' },
  { id: 281, word: '바쁘다', romanization: 'Bappeuda', meaning: 'To be busy', meaningNepali: 'व्यस्त हुनु', category: 'ADJECTIVES' },
  { id: 282, word: '피곤하다', romanization: 'Pigonhada', meaning: 'To be tired', meaningNepali: 'थाकेको हुनु', category: 'ADJECTIVES' },
  { id: 283, word: '비싸다', romanization: 'Bissada', meaning: 'To be expensive', meaningNepali: 'महङ्गो हुनु', category: 'ADJECTIVES' },
  { id: 284, word: '싸다', romanization: 'Ssada', meaning: 'To be cheap', meaningNepali: 'सस्तो हुनु', category: 'ADJECTIVES' },
  { id: 285, word: '맛있다', romanization: 'Masitda', meaning: 'To be delicious', meaningNepali: 'मीठो हुनु', category: 'ADJECTIVES' },
  { id: 286, word: '맛없다', romanization: 'Maseoptda', meaning: 'To be tasteless / Not delicious', meaningNepali: 'मीठो नहुनु', category: 'ADJECTIVES' },
  { id: 287, word: '어렵다', romanization: 'Eoryeopda', meaning: 'To be difficult', meaningNepali: 'गाह्रो हुनु / कठिन हुनु', category: 'ADJECTIVES' },
  { id: 288, word: '쉬운 / 쉽다', romanization: 'Swi-un / Swipda', meaning: 'To be easy', meaningNepali: 'सजिलो हुनु', category: 'ADJECTIVES' },
  { id: 289, word: '기쁘다', romanization: 'Gippeuda', meaning: 'To be glad / Happy', meaningNepali: 'खुसी हुनु', category: 'ADJECTIVES' },
  { id: 290, word: '슬프다', romanization: 'Seulpeuda', meaning: 'To be sad', meaningNepali: 'दुःखी हुनु', category: 'ADJECTIVES' },
  { id: 291, word: '멀다', romanization: 'Meolda', meaning: 'To be far', meaningNepali: 'टाढा हुनु', category: 'ADJECTIVES' },
  { id: 292, word: '가깝다', romanization: 'Gagkapda', meaning: 'To be near / Close', meaningNepali: 'नजिक हुनु', category: 'ADJECTIVES' },
  { id: 293, word: '깨끗하다', romanization: 'Kkaekkeuthada', meaning: 'To be clean', meaningNepali: 'सफा हुनु', category: 'ADJECTIVES' },
  { id: 294, word: '더럽다', romanization: 'Deoreopda', meaning: 'To be dirty', meaningNepali: 'फोहोर हुनु', category: 'ADJECTIVES' },
  { id: 295, word: '조용하다', romanization: 'Joyonghada', meaning: 'To be quiet', meaningNepali: 'शान्त हुनु', category: 'ADJECTIVES' },
  { id: 296, word: '시끄럽다', romanization: 'Sikkeureopda', meaning: 'To be noisy', meaningNepali: 'हल्ला हुनु', category: 'ADJECTIVES' },
  { id: 297, word: '복잡하다', romanization: 'Bokjaphada', meaning: 'To be crowded / Complex', meaningNepali: 'भीडभाड हुनु / जटिल हुनु', category: 'ADJECTIVES' },
  { id: 298, word: '친절하다', romanization: 'Chinjeolhada', meaning: 'To be kind / Friendly', meaningNepali: 'दयालु हुनु / नम्र हुनु', category: 'ADJECTIVES' },
  { id: 299, word: '중요하다', romanization: 'Jung-yohada', meaning: 'To be important', meaningNepali: 'महत्वपूर्ण हुनु', category: 'ADJECTIVES' },
  { id: 300, word: '필요하다', romanization: 'Piryohada', meaning: 'To be necessary / Needed', meaningNepali: 'आवश्यक हुनु / चाहिनु', category: 'ADJECTIVES' },

  // ── 10. PRONOUNS (대명사: 301–330) ──
  { id: 301, word: '저', romanization: 'Jeo', meaning: 'I / Me (humble polite)', meaningNepali: 'म (विनम्र)', category: 'PRONOUNS', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '저는 · 제가' },
  { id: 302, word: '나', romanization: 'Na', meaning: 'I / Me (casual)', meaningNepali: 'म (सामान्य)', category: 'PRONOUNS', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '나는 · 내가' },
  { id: 303, word: '너', romanization: 'Neo', meaning: 'You (casual)', meaningNepali: 'तिमी / तँ', category: 'PRONOUNS', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '너는 · 네가' },
  { id: 304, word: '우리', romanization: 'Uri', meaning: 'We / Us / Our', meaningNepali: 'हामी / हाम्रो', category: 'PRONOUNS', particleOverride: 'HAGO_WITH', particleTagOverride: '우리는 · 우리가' },
  { id: 305, word: '저희', romanization: 'Jeohui', meaning: 'We / Us (humble)', meaningNepali: 'हामी (विनम्र)', category: 'PRONOUNS', particleOverride: 'HAGO_WITH', particleTagOverride: '저희는 · 저희가' },
  { id: 306, word: '당신', romanization: 'Dangsin', meaning: 'You (formal / spouse)', meaningNepali: 'तपाईं (औपचारिक / दम्पती)', category: 'PRONOUNS' },
  { id: 307, word: '그 / 그녀', romanization: 'Geu / Geunyeo', meaning: 'He / She', meaningNepali: 'उ / उनी', category: 'PRONOUNS' },
  { id: 308, word: '이것', romanization: 'Igeot', meaning: 'This thing', meaningNepali: 'यो (वस्तु)', category: 'PRONOUNS', particleOverride: 'EUL_REUL', particleTagOverride: '이것은 · 이것을' },
  { id: 309, word: '그것', romanization: 'Geugeot', meaning: 'That thing (near listener)', meaningNepali: 'त्यो (नजिकको वस्तु)', category: 'PRONOUNS', particleOverride: 'EUL_REUL', particleTagOverride: '그것은 · 그것을' },
  { id: 310, word: '저것', romanization: 'Jeogeot', meaning: 'That thing (over there)', meaningNepali: 'ऊ त्यो (टाढाको वस्तु)', category: 'PRONOUNS', particleOverride: 'EUL_REUL', particleTagOverride: '저것은 · 저것을' },
  { id: 311, word: '여기', romanization: 'Yeogi', meaning: 'Here (this place)', meaningNepali: 'यहाँ', category: 'PRONOUNS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '여기에 · 여기서' },
  { id: 312, word: '거기', romanization: 'Geogi', meaning: 'There (near listener)', meaningNepali: 'त्यहाँ', category: 'PRONOUNS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '거기에 · 거기서' },
  { id: 313, word: '저기', romanization: 'Jeogi', meaning: 'Over there (far)', meaningNepali: 'उता / त्यहाँ टाढा', category: 'PRONOUNS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '저기에 · 저기서' },
  { id: 314, word: '이쪽', romanization: 'Ijjok', meaning: 'This way / This side', meaningNepali: 'यतापट्टि / यो दिशा', category: 'PRONOUNS', particleOverride: 'EURO_MEANS_DIR', particleTagOverride: '이쪽으로' },
  { id: 315, word: '그쪽', romanization: 'Geujjok', meaning: 'That way / Your side', meaningNepali: 'त्यतापट्टि / त्यो दिशा', category: 'PRONOUNS', particleOverride: 'EURO_MEANS_DIR', particleTagOverride: '그쪽으로' },
  { id: 316, word: '저쪽', romanization: 'Jeojjok', meaning: 'That way over there', meaningNepali: 'उतापट्टि / पर दिशा', category: 'PRONOUNS', particleOverride: 'EURO_MEANS_DIR', particleTagOverride: '저쪽으로' },
  { id: 317, word: '누구', romanization: 'Nugu', meaning: 'Who', meaningNepali: 'को / कसले', category: 'PRONOUNS', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '누가 · 누구를' },
  { id: 318, word: '무엇 / 뭐', romanization: 'Mueot / Mwo', meaning: 'What', meaningNepali: 'के', category: 'PRONOUNS', particleOverride: 'EUL_REUL', particleTagOverride: '무엇을 · 뭐가' },
  { id: 319, word: '어디', romanization: 'Eodi', meaning: 'Where', meaningNepali: 'कहाँ', category: 'PRONOUNS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '어디에 · 어디서' },
  { id: 320, word: '언제', romanization: 'Eonje', meaning: 'When', meaningNepali: 'कहिले', category: 'PRONOUNS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '언제 (समय)' },
  { id: 321, word: '얼마', romanization: 'Eolma', meaning: 'How much (price)', meaningNepali: 'कति (मूल्य)', category: 'PRONOUNS' },
  { id: 322, word: '몇', romanization: 'Myeot', meaning: 'How many / What number', meaningNepali: 'कति (संख्या)', category: 'PRONOUNS' },
  { id: 323, word: '어느', romanization: 'Eoneu', meaning: 'Which (country/place)', meaningNepali: 'कुन (देश/ठाउँ)', category: 'PRONOUNS' },
  { id: 324, word: '무슨', romanization: 'Museun', meaning: 'What kind of / Which', meaningNepali: 'कस्तो / कुन प्रकारको', category: 'PRONOUNS' },
  { id: 325, word: '어떤', romanization: 'Eotteon', meaning: 'What kind of / Certain', meaningNepali: 'कस्तो / कुनै', category: 'PRONOUNS' },
  { id: 326, word: '아무', romanization: 'Amu', meaning: 'Any / No one (with neg.)', meaningNepali: 'कुनै पनि / कोही पनि', category: 'PRONOUNS' },
  { id: 327, word: '모두', romanization: 'Modu', meaning: 'Everyone / All', meaningNepali: 'सबैजना / सबै', category: 'PRONOUNS' },
  { id: 328, word: '여러분', romanization: 'Yeoreobun', meaning: 'Everyone / Ladies and gentlemen', meaningNepali: 'तपाईंहरू सबैजना', category: 'PRONOUNS' },
  { id: 329, word: '자기 / 본인', romanization: 'Jagi / Bonin', meaning: 'Oneself', meaningNepali: 'आफैँ / स्वयं', category: 'PRONOUNS' },
  { id: 330, word: '남', romanization: 'Nam', meaning: 'Other people / Stranger', meaningNepali: 'अरू मान्छे / पराई', category: 'PRONOUNS' },

  // ── 11. ADVERBS (부사: 331–365) ──
  { id: 331, word: '아주 / 매우', romanization: 'Aju / Maeu', meaning: 'Very / Extremely', meaningNepali: 'धेरै / अत्यन्त', category: 'ADVERBS' },
  { id: 332, word: '너무', romanization: 'Neomu', meaning: 'Too / So much', meaningNepali: 'ज्यादै / असाध्यै', category: 'ADVERBS' },
  { id: 333, word: '정말 / 진짜', romanization: 'Jeongmal / Jinjja', meaning: 'Really / Truly', meaningNepali: 'साँच्चै / साँच्चिकै', category: 'ADVERBS' },
  { id: 334, word: '많이', romanization: 'Manhi', meaning: 'A lot / Many', meaningNepali: 'धेरै (मात्रा)', category: 'ADVERBS' },
  { id: 335, word: '조금', romanization: 'Jogeum', meaning: 'A little / Slightly', meaningNepali: 'अलिकति / थोरै', category: 'ADVERBS' },
  { id: 336, word: '빨리', romanization: 'Ppalli', meaning: 'Quickly / Fast', meaningNepali: 'छिटो / चाँडै', category: 'ADVERBS' },
  { id: 337, word: '천천히', romanization: 'Cheoncheonhi', meaning: 'Slowly', meaningNepali: 'बिस्तारै', category: 'ADVERBS' },
  { id: 338, word: '자주', romanization: 'Jaju', meaning: 'Often / Frequently', meaningNepali: 'प्रायः / धेरैजसो', category: 'ADVERBS' },
  { id: 339, word: '가끔', romanization: 'Gakkeum', meaning: 'Sometimes', meaningNepali: 'कहिलेकाहीँ', category: 'ADVERBS' },
  { id: 340, word: '항상 / 늘', romanization: 'Hangsang / Neul', meaning: 'Always', meaningNepali: 'सधैँ / सधैँभरि', category: 'ADVERBS' },
  { id: 341, word: '보통', romanization: 'Botong', meaning: 'Usually / Normally', meaningNepali: 'सामान्यतया', category: 'ADVERBS' },
  { id: 342, word: '잘', romanization: 'Jal', meaning: 'Well / Properly', meaningNepali: 'राम्ररी / राम्रोसँग', category: 'ADVERBS' },
  { id: 343, word: '안', romanization: 'An', meaning: 'Not (negation)', meaningNepali: 'होइन / न- (नकार)', category: 'ADVERBS' },
  { id: 344, word: '못', romanization: 'Mot', meaning: 'Cannot (unable to)', meaningNepali: 'सक्दिनँ (असमर्थ)', category: 'ADVERBS' },
  { id: 345, word: '벌써 / 이미', romanization: 'Beolsseo / Imi', meaning: 'Already', meaningNepali: 'पहिले नै / भइसक्यो', category: 'ADVERBS' },
  { id: 346, word: '아직', romanization: 'Ajik', meaning: 'Still / Not yet', meaningNepali: 'अझै / बाँकी नै', category: 'ADVERBS' },
  { id: 347, word: '같이 / 함께', romanization: 'Gachi / Hamkke', meaning: 'Together', meaningNepali: 'सँगै / एकसाथ', category: 'ADVERBS' },
  { id: 348, word: '혼자', romanization: 'Honja', meaning: 'Alone / By oneself', meaningNepali: 'एक्लै', category: 'ADVERBS' },
  { id: 349, word: '다시', romanization: 'Dasi', meaning: 'Again', meaningNepali: 'फेरि / पुनः', category: 'ADVERBS' },
  { id: 350, word: '일찍', romanization: 'Iljjik', meaning: 'Early', meaningNepali: 'छिट्टै / बिहानै', category: 'ADVERBS' },
  { id: 351, word: '늦게', romanization: 'Neutge', meaning: 'Late', meaningNepali: 'ढिलो गरी', category: 'ADVERBS' },
  { id: 352, word: '바로', romanization: 'Baro', meaning: 'Right away / Directly', meaningNepali: 'तुरुन्तै / सिधै', category: 'ADVERBS' },
  { id: 353, word: '꼭', romanization: 'Kkok', meaning: 'Surely / Definitely', meaningNepali: 'अवश्य / पक्कै', category: 'ADVERBS' },
  { id: 354, word: '아마', romanization: 'Ama', meaning: 'Maybe / Perhaps', meaningNepali: 'सायद', category: 'ADVERBS' },
  { id: 355, word: '그냥', romanization: 'Geunyang', meaning: 'Just / Without special reason', meaningNepali: 'त्यसै / यत्तिकै', category: 'ADVERBS' },
  { id: 356, word: '다 / 모두', romanization: 'Da / Modu', meaning: 'All / Completely', meaningNepali: 'सबै / पूरै', category: 'ADVERBS' },
  { id: 357, word: '가장 / 제일', romanization: 'Gajang / Jeil', meaning: 'Most / Best (superlative)', meaningNepali: 'सबैभन्दा', category: 'ADVERBS' },
  { id: 358, word: '더', romanization: 'Deo', meaning: 'More', meaningNepali: 'अझ / अझै बढी', category: 'ADVERBS' },
  { id: 359, word: '덜', romanization: 'Deol', meaning: 'Less', meaningNepali: 'कम / थोरै', category: 'ADVERBS' },
  { id: 360, word: '열심히', romanization: 'Yeolsimhi', meaning: 'Hard / Diligently', meaningNepali: 'मेहनतसाथ / लगनशील भई', category: 'ADVERBS' },
  { id: 361, word: '갑자기', romanization: 'Gapjagi', meaning: 'Suddenly', meaningNepali: 'अचानक', category: 'ADVERBS' },
  { id: 362, word: '계속', romanization: 'Gyesok', meaning: 'Continuously / Keep on', meaningNepali: 'निरन्तर / लगातार', category: 'ADVERBS' },
  { id: 363, word: '먼저', romanization: 'Meonjeo', meaning: 'First / Ahead', meaningNepali: 'पहिले / अगाडि', category: 'ADVERBS' },
  { id: 364, word: '나중에', romanization: 'Najunge', meaning: 'Later', meaningNepali: 'पछि', category: 'ADVERBS' },
  { id: 365, word: '방금 / 아까', romanization: 'Banggeum / Akka', meaning: 'Just now / A little while ago', meaningNepali: 'भर्खरै / एकछिन अघि', category: 'ADVERBS' },

  // ── 12. EXTRA PLACES, FRUITS, VEGETABLES & FOOD (366–405) ──
  { id: 366, word: '도서관', romanization: 'Doseogwan', meaning: 'Library', meaningNepali: 'पुस्तकालय', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 367, word: '공원', romanization: 'Gongwon', meaning: 'Park', meaningNepali: 'पार्क / बगैँचा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 368, word: '카페', romanization: 'Kape', meaning: 'Cafe / Coffee shop', meaningNepali: 'क्याफे', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 369, word: '경찰서', romanization: 'Gyeongchalseo', meaning: 'Police station', meaningNepali: 'प्रहरी चौकी', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 370, word: '백화점', romanization: 'Baekhwajeom', meaning: 'Department store', meaningNepali: 'डिपार्टमेन्ट स्टोर', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 371, word: '교실', romanization: 'Gyosil', meaning: 'Classroom', meaningNepali: 'कक्षाकोठा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 372, word: '영화관 / 극장', romanization: 'Yeonghwagwan / Geukjang', meaning: 'Cinema / Theater', meaningNepali: 'फिल्म हल / सिनेमाघर', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 373, word: '서점', romanization: 'Seojeom', meaning: 'Bookstore', meaningNepali: 'किताब पसल', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 374, word: '미용실', romanization: 'Miyongsil', meaning: 'Hair salon / Barber shop', meaningNepali: 'पार्लर / कपाल काट्ने पसल', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'ESEO_ACTION_PLACE', particleTagOverride: '에 / 에서' },
  { id: 375, word: '세탁소', romanization: 'Setakso', meaning: 'Laundry shop', meaningNepali: 'लुगा धुने पसल (लन्ड्री)', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PLACES', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 376, word: '배', romanization: 'Bae', meaning: 'Pear', meaningNepali: 'नास्पाती', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 377, word: '포도', romanization: 'Podo', meaning: 'Grape', meaningNepali: 'अंगुर', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 378, word: '딸기', romanization: 'Ttalgi', meaning: 'Strawberry', meaningNepali: 'स्ट्रबेरी', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 379, word: '귤 / 오렌지', romanization: 'Gyul / Orenji', meaning: 'Tangerine / Orange', meaningNepali: 'सुन्तला', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 380, word: '복숭아', romanization: 'Boksunga', meaning: 'Peach', meaningNepali: 'आरु', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 381, word: '감자', romanization: 'Gamja', meaning: 'Potato', meaningNepali: 'आलु', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 382, word: '고구마', romanization: 'Goguma', meaning: 'Sweet potato', meaningNepali: 'सखरखण्ड', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 383, word: '양파', romanization: 'Yangpa', meaning: 'Onion', meaningNepali: 'प्याज', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 384, word: '마늘', romanization: 'Maneul', meaning: 'Garlic', meaningNepali: 'लसुन', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 385, word: '당근', romanization: 'Danggeun', meaning: 'Carrot', meaningNepali: 'गाँजर', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 386, word: '오이', romanization: 'Oi', meaning: 'Cucumber', meaningNepali: 'काँक्रो', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 387, word: '토마토', romanization: 'Tomato', meaning: 'Tomato', meaningNepali: 'गोलभेडा', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 388, word: '배추', romanization: 'Baechu', meaning: 'Napa cabbage', meaningNepali: 'बन्दाकोबी', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 389, word: '고추', romanization: 'Gochu', meaning: 'Chili pepper', meaningNepali: 'खुर्सानी', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 390, word: '버섯', romanization: 'Beoseot', meaning: 'Mushroom', meaningNepali: 'च्याउ', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 391, word: '호박', romanization: 'Hobak', meaning: 'Pumpkin / Zucchini', meaningNepali: 'फर्सी', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 392, word: '상추', romanization: 'Sangchu', meaning: 'Lettuce', meaningNepali: 'साग (सलाद पात)', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 393, word: '레몬 / 망고', romanization: 'Remon / Manggo', meaning: 'Lemon / Mango', meaningNepali: 'कागती / आँप', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FRUITS_VEG', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 394, word: '주스', romanization: 'Juseu', meaning: 'Juice', meaningNepali: 'जुस', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 395, word: '김밥', romanization: 'Gimbap', meaning: 'Seaweed rice roll', meaningNepali: 'किम्बाप (भात रोल)', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 396, word: '떡볶이', romanization: 'Tteokbokki', meaning: 'Spicy rice cakes', meaningNepali: 'तक्पोक्की (पिरो परिकार)', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 397, word: '삼겹살', romanization: 'Samgyeopsal', meaning: 'Pork belly BBQ', meaningNepali: 'साम्ग्यप्साल (पोलेको मासु)', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 398, word: '과자', romanization: 'Gwaja', meaning: 'Snacks / Biscuits', meaningNepali: 'बिस्कुट / खाजा', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 399, word: '아이스크림', romanization: 'Aiseukeurim', meaning: 'Ice cream', meaningNepali: 'आइसक्रिम', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 400, word: '볶음밥', romanization: 'Bokkeumbap', meaning: 'Fried rice', meaningNepali: 'फ्राइड राइस (भुटेको भात)', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 401, word: '김치찌개', romanization: 'Gimchijjigae', meaning: 'Kimchi stew', meaningNepali: 'किम्ची झोल/स्ट्यु', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 402, word: '된장찌개', romanization: 'Doenjangjjigae', meaning: 'Soybean paste stew', meaningNepali: 'भटमास पेस्टको झोल', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 403, word: '치킨', romanization: 'Chikin', meaning: 'Fried chicken', meaningNepali: 'फ्राइड चिकेन', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 404, word: '피자', romanization: 'Pija', meaning: 'Pizza', meaningNepali: 'पिज्जा', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 405, word: '샐러드', romanization: 'Saelleodeu', meaning: 'Salad', meaningNepali: 'सलाद', category: 'FOOD', posOverride: 'NOUN', nounTypeOverride: 'FOOD_DRINK', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },

  // ── 13. OBJECTS, PEOPLE, NATURE, WEATHER & COUNTERS (406–455) ──
  { id: 406, word: '지우개', romanization: 'Jiugae', meaning: 'Eraser', meaningNepali: 'इरेजर / मेटाउने', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 407, word: '의자', romanization: 'Uija', meaning: 'Chair', meaningNepali: 'कुर्सी', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 가' },
  { id: 408, word: '책상', romanization: 'Chaeksang', meaning: 'Desk / Study table', meaningNepali: 'डेस्क / टेबल', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 위에' },
  { id: 409, word: '열쇠', romanization: 'Yeolsoe', meaning: 'Key', meaningNepali: 'साँचो', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 410, word: '돈 / 현금', romanization: 'Don / Hyeongeum', meaning: 'Money / Cash', meaningNepali: 'पैसा / नगद', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 411, word: '문', romanization: 'Mun', meaning: 'Door', meaningNepali: 'ढोका', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 412, word: '창문', romanization: 'Changmun', meaning: 'Window', meaningNepali: 'झ्याल', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 413, word: '침대', romanization: 'Chimdae', meaning: 'Bed', meaningNepali: 'पलङ / ओछ्यान', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 414, word: '냉장고', romanization: 'Naengjanggo', meaning: 'Refrigerator', meaningNepali: 'फ्रिज', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 안에' },
  { id: 415, word: '텔레비전', romanization: 'Tellebijeon', meaning: 'Television (TV)', meaningNepali: 'टेलिभिजन (टिभी)', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 416, word: '카메라 / 사진', romanization: 'Kamera / Sajin', meaning: 'Camera / Photo', meaningNepali: 'क्यामेरा / फोटो', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / (으)로' },
  { id: 417, word: '선물', romanization: 'Seonmul', meaning: 'Gift / Present', meaningNepali: 'उपहार', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 418, word: '부모님', romanization: 'Bumonim', meaning: 'Parents', meaningNepali: 'आमाबुबा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'HAGO_WITH', particleTagOverride: '은/는 · 께' },
  { id: 419, word: '할아버지', romanization: 'Harabeoji', meaning: 'Grandfather', meaningNepali: 'हजुरबुबा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'HAGO_WITH', particleTagOverride: '은/는 · 께' },
  { id: 420, word: '할머니', romanization: 'Halmeoni', meaning: 'Grandmother', meaningNepali: 'हजुरआमा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'HAGO_WITH', particleTagOverride: '은/는 · 께' },
  { id: 421, word: '회사원', romanization: 'Hoesawon', meaning: 'Office worker', meaningNepali: 'कम्पनी कर्मचारी', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '은/는 · 이에요' },
  { id: 422, word: '아기 / 아이', romanization: 'Agi / Ai', meaning: 'Baby / Child', meaningNepali: 'शिशु / बच्चा', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'HAGO_WITH', particleTagOverride: '이/가 · 하고' },
  { id: 423, word: '손님', romanization: 'Sonnim', meaning: 'Guest / Customer', meaningNepali: 'पाहुना / ग्राहक', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'PEOPLE', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '이/가 · 께' },
  { id: 424, word: '몸', romanization: 'Mom', meaning: 'Body', meaningNepali: 'शरीर', category: 'HEALTH', posOverride: 'NOUN', nounTypeOverride: 'HEALTH_BODY', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '이 / 가' },
  { id: 425, word: '귀', romanization: 'Gwi', meaning: 'Ear', meaningNepali: 'कान', category: 'HEALTH', posOverride: 'NOUN', nounTypeOverride: 'HEALTH_BODY', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '이 / 가' },
  { id: 426, word: '목 / 허리', romanization: 'Mok / Heori', meaning: 'Neck (throat) / Waist (back)', meaningNepali: 'घाँटी / कम्मर', category: 'HEALTH', posOverride: 'NOUN', nounTypeOverride: 'HEALTH_BODY', particleOverride: 'EUN_NEUN_I_GA', particleTagOverride: '이 / 가' },
  { id: 427, word: '날씨', romanization: 'Nalssi', meaning: 'Weather', meaningNepali: 'मौसम', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 428, word: '비', romanization: 'Bi', meaning: 'Rain', meaningNepali: 'वर्षा / पानी', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 429, word: '눈', romanization: 'Nun', meaning: 'Snow', meaningNepali: 'हिउँ', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 430, word: '바람', romanization: 'Baram', meaning: 'Wind', meaningNepali: 'हावा', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 431, word: '하늘', romanization: 'Haneul', meaning: 'Sky', meaningNepali: 'आकाश', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 432, word: '산', romanization: 'San', meaning: 'Mountain', meaningNepali: 'पहाड', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 433, word: '강', romanization: 'Gang', meaning: 'River', meaningNepali: 'नदी', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 434, word: '바다', romanization: 'Bada', meaning: 'Sea / Ocean', meaningNepali: 'समुद्र', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 에서' },
  { id: 435, word: '나무', romanization: 'Namu', meaning: 'Tree', meaningNepali: 'रूख', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 436, word: '꽃', romanization: 'Kkot', meaning: 'Flower', meaningNepali: 'फूल', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 이' },
  { id: 437, word: '구름 / 해', romanization: 'Gureum / Hae', meaning: 'Cloud / Sun', meaningNepali: 'बादल / घाम (सूर्य)', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 438, word: '달 / 별', romanization: 'Dal / Byeol', meaning: 'Moon / Star', meaningNepali: 'चन्द्रमा / तारा', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 439, word: '봄', romanization: 'Bom', meaning: 'Spring (season)', meaningNepali: 'वसन्त ऋतु', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 (ऋतु)' },
  { id: 440, word: '여름', romanization: 'Yeoreum', meaning: 'Summer (season)', meaningNepali: 'गर्मी ऋतु', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 (ऋतु)' },
  { id: 441, word: '가을', romanization: 'Gaeul', meaning: 'Autumn / Fall', meaningNepali: 'शरद ऋतु', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 (ऋतु)' },
  { id: 442, word: '겨울', romanization: 'Gyeoul', meaning: 'Winter (season)', meaningNepali: 'जाडो ऋतु', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 (ऋतु)' },
  { id: 443, word: '주말 / 휴일', romanization: 'Jumal / Hyuil', meaning: 'Weekend / Holiday', meaningNepali: 'सप्ताहन्त / बिदाको दिन', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에' },
  { id: 444, word: '생일', romanization: 'Saengil', meaning: 'Birthday', meaningNepali: 'जन्मदिन', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에' },
  { id: 445, word: '강아지 / 개', romanization: 'Gangaji / Gae', meaning: 'Puppy / Dog', meaningNepali: 'कुकुरको छाउरा / कुकुर', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 446, word: '고양이', romanization: 'Goyangi', meaning: 'Cat', meaningNepali: 'बिरालो', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 447, word: '빨간색 / 파란색', romanization: 'Ppalgansaek / Paransaek', meaning: 'Red / Blue color', meaningNepali: 'रातो / निलो रङ', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 448, word: '하얀색 / 검은색', romanization: 'Hayansaek / Geomeunsaek', meaning: 'White / Black color', meaningNepali: 'सेतो / कालो रङ', category: 'NATURE', posOverride: 'NOUN', nounTypeOverride: 'NATURE_WEATHER' },
  { id: 449, word: '개 (단위)', romanization: 'Gae', meaning: 'Counter for general items', meaningNepali: 'वटा (सामान गन्ने एकाइ)', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS' },
  { id: 450, word: '명 / 분', romanization: 'Myeong / Bun', meaning: 'Counter for people (plain/polite)', meaningNepali: 'जना (मान्छे गन्ने एकाइ)', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS' },
  { id: 451, word: '병 / 잔', romanization: 'Byeong / Jan', meaning: 'Bottle / Cup counter', meaningNepali: 'बोतल / कप एकाइ', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS' },
  { id: 452, word: '권 / 장', romanization: 'Gwon / Jang', meaning: 'Book / Flat sheet counter', meaningNepali: 'थान / पाता एकाइ', category: 'NUMBERS', posOverride: 'NOUN', nounTypeOverride: 'TIME_NUMBERS' },
  { id: 453, word: '안 / 밖', romanization: 'An / Bak', meaning: 'Inside / Outside', meaningNepali: 'भित्र / बाहिर', category: 'TRANSPORT', posOverride: 'NOUN', nounTypeOverride: 'TRANSPORT_DIR', particleOverride: 'E_TIME_PLACE', particleTagOverride: '에 / 으로' },
  { id: 454, word: '음악 / 노래', romanization: 'Eumak / Norae', meaning: 'Music / Song', meaningNepali: 'संगीत / गीत', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '을 / 를' },
  { id: 455, word: '영화 / 사진', romanization: 'Yeonghwa / Sajin', meaning: 'Movie / Photograph', meaningNepali: 'चलचित्र (फिल्म) / फोटो', category: 'DAILY', posOverride: 'NOUN', nounTypeOverride: 'OBJECTS', particleOverride: 'EUL_REUL', particleTagOverride: '를 / 을' },

  // ── 14. EXTRA CORE VERBS & ADJECTIVES (456–500) ──
  { id: 456, word: '주다', romanization: 'Juda', meaning: 'To give', meaningNepali: 'दिनु', category: 'VERBS' },
  { id: 457, word: '받다', romanization: 'Batda', meaning: 'To receive / Get', meaningNepali: 'पाउनु / लिनु', category: 'VERBS' },
  { id: 458, word: '앉다', romanization: 'Anda', meaning: 'To sit down', meaningNepali: 'बस्नु', category: 'VERBS' },
  { id: 459, word: '서다', romanization: 'Seoda', meaning: 'To stand', meaningNepali: 'उभिनु', category: 'VERBS' },
  { id: 460, word: '걷다', romanization: 'Geotda', meaning: 'To walk', meaningNepali: 'हिँड्नु', category: 'VERBS' },
  { id: 461, word: '뛰다 / 달리다', romanization: 'Ttwida / Dallida', meaning: 'To run / Jump', meaningNepali: 'दौडनु / उफ्रनु', category: 'VERBS' },
  { id: 462, word: '열다', romanization: 'Yeolda', meaning: 'To open', meaningNepali: 'खोल्नु', category: 'VERBS' },
  { id: 463, word: '닫다', romanization: 'Datda', meaning: 'To close / Shut', meaningNepali: 'बन्द गर्नु', category: 'VERBS' },
  { id: 464, word: '씻다', romanization: 'Ssitda', meaning: 'To wash', meaningNepali: 'धुनु / पखाल्नु', category: 'VERBS' },
  { id: 465, word: '배우다', romanization: 'Baeuda', meaning: 'To learn', meaningNepali: 'सिक्नु', category: 'VERBS' },
  { id: 466, word: '가르치다', romanization: 'Gareuchida', meaning: 'To teach', meaningNepali: 'सिकाउनु / पढाउनु', category: 'VERBS' },
  { id: 467, word: '좋아하다', romanization: 'Joahada', meaning: 'To like', meaningNepali: 'मन पराउनु', category: 'VERBS' },
  { id: 468, word: '싫어하다', romanization: 'Sireohada', meaning: 'To dislike / Hate', meaningNepali: 'मन नपराउनु', category: 'VERBS' },
  { id: 469, word: '살다', romanization: 'Salda', meaning: 'To live / Reside', meaningNepali: 'बस्नु / बाँच्नु', category: 'VERBS' },
  { id: 470, word: '찾다', romanization: 'Chatda', meaning: 'To find / Look for', meaningNepali: 'खोज्नु / भेट्टाउनु', category: 'VERBS' },
  { id: 471, word: '빌리다', romanization: 'Billida', meaning: 'To borrow / Rent', meaningNepali: 'सापट लिनु / भाडामा लिनु', category: 'VERBS' },
  { id: 472, word: '돌려주다', romanization: 'Dollyeojuda', meaning: 'To give back / Return', meaningNepali: 'फिर्ता दिनु', category: 'VERBS' },
  { id: 473, word: '찍다', romanization: 'Jjikda', meaning: 'To take (a photo) / Stamp', meaningNepali: 'फोटो खिच्नु / छाप लगाउनु', category: 'VERBS' },
  { id: 474, word: '노래하다', romanization: 'Noraehada', meaning: 'To sing', meaningNepali: 'गीत गाउनु', category: 'VERBS' },
  { id: 475, word: '여행하다', romanization: 'Yeohaenghada', meaning: 'To travel', meaningNepali: 'यात्रा गर्नु', category: 'VERBS' },
  { id: 476, word: '놀다', romanization: 'Nolda', meaning: 'To play / Hang out', meaningNepali: 'खेल्नु / रमाइलो गर्नु', category: 'VERBS' },
  { id: 477, word: '보내다', romanization: 'Bonaeda', meaning: 'To send / Spend time', meaningNepali: 'पठाउनु / समय बिताउनु', category: 'VERBS' },
  { id: 478, word: '입다', romanization: 'Ipda', meaning: 'To wear (clothes)', meaningNepali: 'कपडा लगाउनु', category: 'VERBS' },
  { id: 479, word: '신다', romanization: 'Sinda', meaning: 'To wear (shoes/socks)', meaningNepali: 'जुत्ता / मोजा लगाउनु', category: 'VERBS' },
  { id: 480, word: '쓰다 (모자/안경)', romanization: 'Sseuda', meaning: 'To wear (hat/glasses)', meaningNepali: 'टोपी / चश्मा लगाउनु', category: 'VERBS' },
  { id: 481, word: '벗다', romanization: 'Beotda', meaning: 'To take off (clothes/shoes)', meaningNepali: 'फुकाल्नु / खोल्नु', category: 'VERBS' },
  { id: 482, word: '만들다', romanization: 'Mandeulda', meaning: 'To make / Create', meaningNepali: 'बनाउनु', category: 'VERBS' },
  { id: 483, word: '따뜻하다', romanization: 'Ttatteuthada', meaning: 'To be warm', meaningNepali: 'न्यानो हुनु', category: 'ADJECTIVES' },
  { id: 484, word: '시원하다', romanization: 'Siwonhada', meaning: 'To be cool / Refreshing', meaningNepali: 'शीतल / चिसो-आनन्द हुनु', category: 'ADJECTIVES' },
  { id: 485, word: '예쁘다', romanization: 'Yeppeuda', meaning: 'To be pretty / Beautiful', meaningNepali: 'सुन्दर हुनु', category: 'ADJECTIVES' },
  { id: 486, word: '멋있다', romanization: 'Meositda', meaning: 'To be cool / Handsome', meaningNepali: 'ह्यान्डसम / आकर्षक हुनु', category: 'ADJECTIVES' },
  { id: 487, word: '재미있다', romanization: 'Jaemiitda', meaning: 'To be fun / Interesting', meaningNepali: 'रमाइलो हुनु', category: 'ADJECTIVES' },
  { id: 488, word: '재미없다', romanization: 'Jaemieoptda', meaning: 'To be boring', meaningNepali: 'बोर लाग्दो हुनु', category: 'ADJECTIVES' },
  { id: 489, word: '높다', romanization: 'Nopda', meaning: 'To be high / Tall', meaningNepali: 'अग्लो हुनु', category: 'ADJECTIVES' },
  { id: 490, word: '낮다', romanization: 'Natda', meaning: 'To be low', meaningNepali: 'होचो हुनु', category: 'ADJECTIVES' },
  { id: 491, word: '길다', romanization: 'Gilda', meaning: 'To be long', meaningNepali: 'लामो हुनु', category: 'ADJECTIVES' },
  { id: 492, word: '짧다', romanization: 'Jjalda', meaning: 'To be short (length)', meaningNepali: 'छोटो हुनु', category: 'ADJECTIVES' },
  { id: 493, word: '넓다', romanization: 'Neolda', meaning: 'To be wide / Spacious', meaningNepali: 'फराकिलो हुनु', category: 'ADJECTIVES' },
  { id: 494, word: '좁다', romanization: 'Jopda', meaning: 'To be narrow / Cramped', meaningNepali: 'साँघुरो हुनु', category: 'ADJECTIVES' },
  { id: 495, word: '무겁다', romanization: 'Mugeopda', meaning: 'To be heavy', meaningNepali: 'गह्रौँ हुनु', category: 'ADJECTIVES' },
  { id: 496, word: '가볍다', romanization: 'Gabyeopda', meaning: 'To be light (weight)', meaningNepali: 'हलुका हुनु', category: 'ADJECTIVES' },
  { id: 497, word: '똑똑하다', romanization: 'Ttokttokhada', meaning: 'To be smart / Clever', meaningNepali: 'बाठो / चतुर हुनु', category: 'ADJECTIVES' },
  { id: 498, word: '배고프다', romanization: 'Baegopeuda', meaning: 'To be hungry', meaningNepali: 'भोक लाग्नु', category: 'ADJECTIVES' },
  { id: 499, word: '목마르다', romanization: 'Mokmareuda', meaning: 'To be thirsty', meaningNepali: 'तिर्खा लाग्नु', category: 'ADJECTIVES' },
  { id: 500, word: '심심하다', romanization: 'Simsimhada', meaning: 'To be bored', meaningNepali: 'अल्छी लाग्नु / बोर हुनु', category: 'ADJECTIVES' },
];

export const KOREAN_500_COMMON_WORDS = KOREAN_300_COMMON_WORDS;
