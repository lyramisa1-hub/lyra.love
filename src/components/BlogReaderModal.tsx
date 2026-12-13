import React, { useEffect } from 'react';
import { X, Calendar, Tag, ExternalLink } from 'lucide-react';
import { BlogPost } from '../data/siteData';

interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (post) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-[#faf9f6] rounded-2xl shadow-2xl border border-[#e5e0d8] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#f4f2ec] border-b border-[#e2ddd3] shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#777777]">
            <Calendar className="w-3.5 h-3.5" />
            <span>{post.date}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#666666] hover:text-[#222222] hover:bg-[#eae5db] rounded-lg transition-colors cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Article Body */}
        <div className="overflow-y-auto px-6 sm:px-10 py-8 space-y-6">
          <div className="space-y-3 pb-6 border-b border-[#ece7de]">
            <h2 className="text-xl sm:text-2xl font-normal text-[#222222] font-serif-jp leading-snug">
              {post.title}
            </h2>
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#628587]">
                <Tag className="w-3 h-3 text-[#799fa1]" />
                {post.tags.map((tag, i) => (
                  <span key={i} className="hover:underline">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Article Text Content */}
          <div className="prose prose-stone max-w-none text-[#333333] font-serif-jp text-base leading-relaxed sm:leading-loose whitespace-pre-line">
            {post.content}
          </div>

          {/* Original Link */}
          <div className="pt-8 border-t border-[#ece7de] flex items-center justify-between text-xs text-[#888888]">
            <span>Written by Lyra ✵ Artist of LIFE</span>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#2c5f62] hover:text-[#1d4244] font-medium transition-colors"
            >
              <span>Ameba Owndで元の記事を見る</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
