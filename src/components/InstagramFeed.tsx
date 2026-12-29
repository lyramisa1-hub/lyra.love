import React, { useEffect, useState } from 'react';
import { Copy, Play } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { OptimizedImage } from './OptimizedImage';

interface InstagramPost {
  id: string;
  caption: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  imageUrl: string;
  smallImageUrl?: string;
  permalink: string;
  timestamp: string;
}

function isSafeHttps(url: string): boolean {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

export const InstagramFeed: React.FC = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    fetch('/api/instagram?limit=9')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean; posts?: InstagramPost[] } | null) => {
        if (!active) return;
        if (data && Array.isArray(data.posts)) {
          const safePosts = data.posts.filter(
            (p) => isSafeHttps(p.imageUrl) && isSafeHttps(p.permalink)
          );
          setPosts(safePosts);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="max-w-[680px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 my-10">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-square rounded-[6px] bg-[#f4f0e9] border border-[#ede7de] animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="max-w-[270px] mx-auto my-10 sm:my-14 overflow-hidden">
        <a
          href={SITE_META.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block group"
        >
          <OptimizedImage
            src={SITE_META.instagramImage}
            alt={`Instagram ${SITE_META.instagramHandle}`}
            variant="card"
            className="w-full h-auto object-cover organic-photo group-hover:scale-[1.01] transition-transform duration-300"
          />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-10 my-10 sm:my-14">
      <div className="max-w-[680px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square bg-[#f5f2eb] overflow-hidden rounded-[6px] border border-[#ebe5dc] shadow-xs block"
          >
            <img
              src={post.imageUrl}
              srcSet={
                post.smallImageUrl && isSafeHttps(post.smallImageUrl)
                  ? `${post.smallImageUrl} 300w, ${post.imageUrl} 525w`
                  : undefined
              }
              sizes="(max-width: 640px) 46vw, 220px"
              alt={post.caption || `Instagram ${SITE_META.instagramHandle}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            {post.mediaType === 'VIDEO' && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-[2px]"
              >
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
            )}
            {post.mediaType === 'CAROUSEL_ALBUM' && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-[2px]"
              >
                <Copy className="w-3 h-3" />
              </span>
            )}
            {post.caption && (
              <div className="absolute inset-0 bg-[#2a2824]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex items-end text-left">
                <p className="text-[11px] sm:text-xs text-[#fcfbfa] u-font leading-relaxed line-clamp-3">
                  {post.caption}
                </p>
              </div>
            )}
          </a>
        ))}
      </div>

      <div className="pt-2">
        <a
          href={SITE_META.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn__item"
        >
          {SITE_META.instagramHandle}
        </a>
      </div>
    </div>
  );
};
