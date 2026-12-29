import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BEHOLD_FEED_URL = 'https://feeds.behold.so/ZIEzWZFIQfVtaqCxJlOl';

interface BeholdSize {
  mediaUrl?: string;
}

interface BeholdPostItem {
  id?: string;
  caption?: string;
  prunedCaption?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
  timestamp?: string;
  sizes?: {
    small?: BeholdSize;
    medium?: BeholdSize;
    large?: BeholdSize;
    full?: BeholdSize;
  };
}

interface InstagramApiItem {
  id?: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
}

interface SafeInstagramPost {
  id: string;
  caption: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  imageUrl: string;
  smallImageUrl?: string;
  permalink: string;
  timestamp: string;
}

interface CacheEntry {
  posts: SafeInstagramPost[];
  expiresAt: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const feedCache = new Map<number, CacheEntry>();

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2048) {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeBeholdPost(item: BeholdPostItem): SafeInstagramPost | null {
  if (typeof item.id !== 'string' || !item.id) return null;
  if (!isSafeHttpsUrl(item.permalink)) return null;

  const rawType = item.mediaType;
  const mediaType: SafeInstagramPost['mediaType'] =
    rawType === 'VIDEO' || rawType === 'CAROUSEL_ALBUM' ? rawType : 'IMAGE';

  const candidateImage =
    item.sizes?.medium?.mediaUrl ||
    item.sizes?.large?.mediaUrl ||
    (mediaType === 'VIDEO'
      ? item.thumbnailUrl || item.mediaUrl
      : item.mediaUrl || item.thumbnailUrl);

  if (!isSafeHttpsUrl(candidateImage)) return null;

  const rawCaption =
    typeof item.prunedCaption === 'string' && item.prunedCaption.trim()
      ? item.prunedCaption
      : typeof item.caption === 'string'
        ? item.caption
        : '';

  const smallImageUrl = isSafeHttpsUrl(item.sizes?.small?.mediaUrl)
    ? item.sizes?.small?.mediaUrl
    : undefined;

  return {
    id: item.id,
    caption: rawCaption.slice(0, 300),
    mediaType,
    imageUrl: candidateImage,
    smallImageUrl,
    permalink: item.permalink,
    timestamp: typeof item.timestamp === 'string' ? item.timestamp : '',
  };
}

function sanitizeGraphPost(item: InstagramApiItem): SafeInstagramPost | null {
  if (typeof item.id !== 'string' || !item.id) return null;
  if (!isSafeHttpsUrl(item.permalink)) return null;

  const rawType = item.media_type;
  const mediaType: SafeInstagramPost['mediaType'] =
    rawType === 'VIDEO' || rawType === 'CAROUSEL_ALBUM' ? rawType : 'IMAGE';

  const candidateImage =
    mediaType === 'VIDEO'
      ? item.thumbnail_url || item.media_url
      : item.media_url || item.thumbnail_url;

  if (!isSafeHttpsUrl(candidateImage)) return null;

  return {
    id: item.id,
    caption: typeof item.caption === 'string' ? item.caption.slice(0, 300) : '',
    mediaType,
    imageUrl: candidateImage,
    permalink: item.permalink,
    timestamp: typeof item.timestamp === 'string' ? item.timestamp : '',
  };
}

async function fetchFromBehold(limit: number): Promise<SafeInstagramPost[]> {
  const upstream = await fetch(BEHOLD_FEED_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!upstream.ok) {
    throw new Error(`Behold feed failed with status ${upstream.status}`);
  }

  const payload = (await upstream.json()) as { posts?: BeholdPostItem[] } | BeholdPostItem[];
  const rawItems = Array.isArray(payload)
    ? payload
    : Array.isArray(payload.posts)
      ? payload.posts
      : [];

  return rawItems
    .map(sanitizeBeholdPost)
    .filter((post): post is SafeInstagramPost => post !== null)
    .slice(0, limit);
}

async function fetchFromInstagramGraph(token: string, limit: number): Promise<SafeInstagramPost[]> {
  const endpoint = new URL('https://graph.instagram.com/me/media');
  endpoint.searchParams.set(
    'fields',
    'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp'
  );
  endpoint.searchParams.set('limit', String(limit));
  endpoint.searchParams.set('access_token', token);

  const upstream = await fetch(endpoint.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!upstream.ok) {
    throw new Error(`Instagram Graph API failed with status ${upstream.status}`);
  }

  const payload = (await upstream.json()) as { data?: InstagramApiItem[] };
  const rawItems = Array.isArray(payload.data) ? payload.data : [];

  return rawItems
    .map(sanitizeGraphPost)
    .filter((post): post is SafeInstagramPost => post !== null)
    .slice(0, limit);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.disable('x-powered-by');

  app.get('/api/instagram', async (req: Request, res: Response) => {
    const rawLimit = typeof req.query.limit === 'string' ? Number.parseInt(req.query.limit, 10) : 9;
    const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 12) : 9;

    const cached = feedCache.get(limit);
    if (cached && cached.expiresAt > Date.now()) {
      res.json({ configured: true, posts: cached.posts });
      return;
    }

    try {
      const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
      const posts =
        token && token !== 'MY_INSTAGRAM_ACCESS_TOKEN'
          ? await fetchFromInstagramGraph(token, limit)
          : await fetchFromBehold(limit);

      if (posts.length > 0) {
        feedCache.set(limit, {
          posts,
          expiresAt: Date.now() + CACHE_TTL_MS,
        });
      }

      res.json({ configured: true, posts });
    } catch {
      console.error('Instagram feed fetch failed');
      res.json({ configured: true, posts: [] });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
