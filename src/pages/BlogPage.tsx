import React from 'react';
import { BLOG_POSTS, BlogPost, SITE_META } from '../data/siteData';
import { OptimizedImage } from '../components/OptimizedImage';

interface BlogPageProps {
  onOpenBlog: (post: BlogPost) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenBlog }) => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        {/* Title */}
        <section className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font">
            blog
          </h1>
          <p className="text-xs sm:text-[13px] text-[#78736a] u-font tracking-widest">
            記事一覧
          </p>
        </section>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => onOpenBlog(post)}
              className="cursor-pointer group flex flex-col space-y-3"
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
              <h2 className="text-sm font-normal text-[#2e2c28] u-font line-clamp-2 leading-[1.7] group-hover:text-[#6a655c] transition-colors">
                {post.title}
              </h2>
            </article>
          ))}
        </div>

        {/* Original Blog Archive Link */}
        <div className="text-center pt-8 border-t border-[#ede7de]">
          <a
            href="https://lyramisa.theblog.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn__item"
          >
            Ameba Ownd 公式ブログを開く
          </a>
        </div>
      </div>
    </div>
  );
};
