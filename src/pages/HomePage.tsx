import React from 'react';
import { SITE_META, PROFILE_INFO, BLOG_POSTS, YOUTUBE_VIDEOS, BlogPost, VideoItem } from '../data/siteData';
import { InstagramFeed } from '../components/InstagramFeed';
import { OptimizedImage } from '../components/OptimizedImage';
import { LiteYouTube } from '../components/LiteYouTube';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onOpenBlog: (post: BlogPost) => void;
  onOpenVideo: (video: VideoItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBlog,
}) => {
  return (
    <div className="w-full bg-[#fcfbfa] relative">
      {/* 1. KEYVISUAL (Top Cover Banner) - pinned on scroll so white content glides over it; object-top keeps head uncropped */}
      <div className="sticky top-[54px] z-0 w-full bg-[#f7f5f0] overflow-hidden flex justify-center">
        <OptimizedImage
          src={SITE_META.coverImage}
          alt="Lyra / Blessing of Life"
          variant="hero"
          priority
          className="w-full max-w-[1440px] h-auto max-h-[82vh] object-cover object-top"
        />
      </div>

      {/* Sliding white content layer that rises over the pinned top photo */}
      <div className="relative z-10 bg-[#fcfbfa] border-t border-[#ede7de] shadow-[0_-10px_30px_rgba(45,38,25,0.06)]">
        {/* 2. SITE INFO BANNER */}
        <div className="border-b border-[#ede7de] px-6 py-16 sm:py-24 text-center">
          <h1 className="text-3xl sm:text-5xl font-light tracking-[3px] text-[#2c2a26] u-font leading-tight">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
              Lyra / Blessing of Life
            </a>
          </h1>
          <p className="mt-8 text-xs sm:text-[13.5px] text-[#747067] tracking-[2px] leading-[2.6] max-w-[640px] mx-auto u-font">
            いのちを祝おう。　いのちを歌おう。<br />
            歓びは生まれながらにしての権利なのだから。
          </p>
        </div>

        {/* 3. MAIN CONTENT CONTAINER */}
        <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* SECTION 1: Aura-Soma */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.auraSomaImage}
              alt="Aura-Soma"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#2c2a26] tracking-[3px] u-font my-8">
            Aura-Soma
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('session')}
              className="btn__item"
            >
              個人セッション
            </button>
            <button
              onClick={() => onNavigate('aura-soma')}
              className="btn__item"
            >
              資格認定講座
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 2: Mother Earth Healing */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.motherEarthImage}
              alt="Mother Earth Healing"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#2c2a26] tracking-[3px] u-font my-8">
            Mother Earth Healing
          </h2>
          <div className="flex justify-center pt-2">
            <button
              onClick={() => onNavigate('inochi')}
              className="btn__item"
            >
              遠隔ヒーリング
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 3: Red Tent */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.redTentImage}
              alt="Red Tent"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#2c2a26] tracking-[3px] u-font my-8">
            Red Tent
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('redtent')}
              className="btn__item"
            >
              聖なる性の集う場所
            </button>
            <a
              href={SITE_META.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              黒ライラのここだけの話♡（公式LINE）
            </a>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 4: profile */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-center text-[#2c2a26] tracking-[3px] u-font mb-10 sm:mb-12">
            profile
          </h2>

          <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.profileImage}
              alt="Lyra"
              variant="portrait"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <h3 className="text-xl sm:text-2xl font-normal text-center text-[#2c2a26] u-font tracking-[1.5px] my-8">
            Lyra ✵ Artist of LIFE
          </h3>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto space-y-6 text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em]">
            {PROFILE_INFO.bioPoints.map((point, idx) => (
              <p key={idx} className="text-justify">
                {point}
              </p>
            ))}

            <div className="pt-10 border-t border-[#ede7de] space-y-3 text-left">
              <p className="font-bold text-[#2a2824] tracking-wide">【works】</p>
              {PROFILE_INFO.works.map((w, i) => (
                <p key={i} className="pl-1">✵ {w}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#ede7de] space-y-3 text-left">
              <p className="font-bold text-[#2a2824] tracking-wide">【I am】</p>
              {PROFILE_INFO.identity.map((item, i) => (
                <p key={i} className="pl-1">✵ {item}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 5: blog */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-center text-[#2c2a26] tracking-[3px] u-font mb-12 sm:mb-16">
            blog
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(0, 6).map((post) => (
              <article
                key={post.id}
                onClick={() => onOpenBlog(post)}
                className="cursor-pointer group flex flex-col space-y-3 text-left"
              >
                <div className="aspect-[4/3] bg-[#f5f2eb] overflow-hidden rounded-[6px] border border-[#ebe5dc] shadow-xs">
                  <OptimizedImage
                    src={SITE_META.auraSomaImage}
                    alt={post.title}
                    variant="card"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
                <time className="text-[11px] text-[#868177] u-font tracking-wide">
                  {post.date}
                </time>
                <h3 className="text-sm font-normal text-[#2e2c28] u-font line-clamp-2 leading-[1.7] group-hover:text-[#6a655c] transition-colors">
                  {post.title}
                </h3>
              </article>
            ))}
          </div>

          <div className="text-center pt-8">
            <button
              onClick={() => onNavigate('blog')}
              className="btn__item"
            >
              もっと見る
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 6: Instagram */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-[#2c2a26] tracking-[3px] u-font mb-10 sm:mb-12">
            Instagram
          </h2>
          <InstagramFeed />
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* SECTION 7: You Tube */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-center text-[#2c2a26] tracking-[3px] u-font mb-12 sm:mb-16">
            You Tube
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {YOUTUBE_VIDEOS.map((video) => (
              <div key={video.id} className="space-y-3">
                <LiteYouTube videoId={video.youtubeId} title={video.title} />
                <p className="text-xs text-[#6a665e] u-font truncate tracking-wide">
                  {video.title}
                </p>
              </div>
            ))}
          </div>
        </section>
        </div>
      </div>
    </div>
  );
};
