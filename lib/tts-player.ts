/**
 * Universal Cross-Browser TTS Audio Player
 * Works reliably across Chrome, Android browsers, Facebook/Messenger in-app WebView,
 * Opera, Microsoft Edge, Firefox, and iOS/macOS Safari.
 *
 * Strategy:
 * 1. Synchronously trigger HTML5 <audio> via `/api/tts` MP3 stream inside the user click gesture
 *    (avoids missing OS voice packs & satisfies mobile/WebView autoplay rules).
 * 2. Automatically fall back to smart Web Speech API (`speechSynthesis` with explicit voice selection
 *    and `resume()` guard) if offline or upstream TTS is blocked.
 */

export type TtsLang = 'ko-KR' | 'ja-JP';

export interface SpeakOptions {
  lang?: TtsLang;
  rate?: number;
  onEnd?: () => void;
  onError?: () => void;
}

let sharedAudio: HTMLAudioElement | null = null;
let activePlayToken = 0;

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

function findBestVoice(lang: TtsLang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const prefix = lang.slice(0, 2).toLowerCase();
  const exactMatches = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const candidates = exactMatches.length > 0 ? exactMatches : prefixMatches;
  if (candidates.length === 0) return null;

  // Prefer natural/neural/Google/Microsoft voices if present
  const preferred = candidates.find((v) =>
    /google|microsoft|natural|online|neural|yuna|kyoko|otoya|nanami|sun-hi/i.test(v.name)
  );
  return preferred || candidates[0];
}

function playWebSpeechFallback(
  text: string,
  lang: TtsLang,
  rate: number,
  token: number,
  onEnd?: () => void,
  onError?: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onError?.();
    onEnd?.();
    return;
  }

  try {
    const synth = window.speechSynthesis;
    const wasActive = synth.speaking || synth.pending;
    if (wasActive) synth.cancel();

    const triggerSpeak = () => {
      if (token !== activePlayToken) return;
      try {
        synth.resume();
      } catch {}

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      const voice = findBestVoice(lang);
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (token === activePlayToken) onEnd?.();
      };
      utterance.onerror = () => {
        if (token === activePlayToken) {
          onError?.();
          onEnd?.();
        }
      };

      synth.speak(utterance);
    };

    // Android Chrome & Safari often drop speak() if called in the exact tick after cancel()
    if (wasActive) {
      setTimeout(triggerSpeak, 45);
    } else {
      triggerSpeak();
    }
  } catch {
    onError?.();
    onEnd?.();
  }
}

export function stopSpeaking(): void {
  activePlayToken += 1;
  if (typeof window === 'undefined') return;

  if (sharedAudio) {
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {}
  }

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

export function speakText(text: string, options: SpeakOptions = {}): void {
  if (typeof window === 'undefined') return;
  const cleaned = (text || '').trim();
  if (!cleaned) {
    options.onEnd?.();
    return;
  }

  const lang: TtsLang = options.lang || 'ko-KR';
  const rate = typeof options.rate === 'number' ? options.rate : 0.9;

  stopSpeaking();
  const token = activePlayToken;

  const audio = getSharedAudio();
  if (!audio) {
    playWebSpeechFallback(cleaned, lang, rate, token, options.onEnd, options.onError);
    return;
  }

  const shortLang = lang.startsWith('ja') ? 'ja' : 'ko';
  const apiUrl = `/api/tts?lang=${shortLang}&text=${encodeURIComponent(cleaned.slice(0, 450))}`;

  let fellBack = false;
  const handleFallback = () => {
    if (fellBack || token !== activePlayToken) return;
    fellBack = true;
    audio.onended = null;
    audio.onerror = null;
    playWebSpeechFallback(cleaned, lang, rate, token, options.onEnd, options.onError);
  };

  audio.onended = () => {
    if (token === activePlayToken) options.onEnd?.();
  };
  audio.onerror = handleFallback;
  audio.src = apiUrl;
  try {
    audio.playbackRate = rate;
  } catch {}

  // Must invoke play() synchronously inside user gesture for iOS Safari / Facebook WebView
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(handleFallback);
  }
}

export function playKoreanAudio(text: string, options: Omit<SpeakOptions, 'lang'> = {}): void {
  const cleanText = (text || '').split('(')[0].split('/')[0].trim();
  speakText(cleanText || text, { rate: 0.85, ...options, lang: 'ko-KR' });
}

export function playJapaneseAudio(text: string, options: Omit<SpeakOptions, 'lang'> = {}): void {
  speakText(text, { rate: 0.85, ...options, lang: 'ja-JP' });
}
