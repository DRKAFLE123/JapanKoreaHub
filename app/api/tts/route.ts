import { NextResponse } from 'next/server';

const MAX_CACHE_ENTRIES = 300;
const audioCache = new Map<string, Uint8Array>();

function setCachedAudio(key: string, data: Uint8Array) {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, data);
}

function splitIntoTtsChunks(text: string, maxLen = 175): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const chunks: string[] = [];
  let remaining = cleaned;
  while (remaining.length > maxLen) {
    let splitIdx = -1;
    for (let i = maxLen; i >= Math.floor(maxLen * 0.5); i--) {
      if (/[.!?。！？,\s]/.test(remaining[i])) {
        splitIdx = i + 1;
        break;
      }
    }
    if (splitIdx <= 0) splitIdx = maxLen;
    chunks.push(remaining.slice(0, splitIdx).trim());
    remaining = remaining.slice(splitIdx).trim();
  }
  if (remaining) chunks.push(remaining);
  return chunks.filter(Boolean);
}

async function fetchTtsChunk(chunk: string, tl: 'ko' | 'ja'): Promise<Uint8Array | null> {
  const endpoints = [
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(chunk)}`,
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${tl}&q=${encodeURIComponent(chunk)}`,
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
      });
      clearTimeout(timeout);
      if (res.ok) {
        const arr = await res.arrayBuffer();
        if (arr.byteLength > 100) {
          return new Uint8Array(arr);
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawText = (searchParams.get('text') || '').trim();
  const rawLang = (searchParams.get('lang') || 'ko').toLowerCase();
  const tl: 'ko' | 'ja' = rawLang.startsWith('ja') ? 'ja' : 'ko';

  if (!rawText) {
    return NextResponse.json({ error: 'Missing text parameter' }, { status: 400 });
  }

  const normalized = rawText.slice(0, 450);
  const cacheKey = `${tl}:${normalized}`;

  const cached = audioCache.get(cacheKey);
  if (cached) {
    return new NextResponse(Buffer.from(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(cached.byteLength),
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  const chunks = splitIntoTtsChunks(normalized);
  const buffers: Uint8Array[] = [];

  for (const chunk of chunks) {
    const buf = await fetchTtsChunk(chunk, tl);
    if (!buf) {
      return NextResponse.json({ error: 'Upstream TTS unavailable' }, { status: 502 });
    }
    buffers.push(buf);
  }

  const combined = Buffer.concat(buffers);
  setCachedAudio(cacheKey, new Uint8Array(combined));

  return new NextResponse(combined, {
    status: 200,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Length': String(combined.byteLength),
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
