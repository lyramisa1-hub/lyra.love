import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface LiteYouTubeProps {
  videoId: string;
  title: string;
}

export const LiteYouTube: React.FC<LiteYouTubeProps> = ({ videoId, title }) => {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <div className="relative aspect-video w-full bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
      className="group relative aspect-video w-full bg-[#1a1917] rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs block cursor-pointer text-left"
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
        <span className="w-14 h-14 rounded-full bg-[#fcfbfa]/90 group-hover:bg-white text-[#2c2a26] shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <Play className="w-6 h-6 fill-current ml-0.5" />
        </span>
      </div>
    </button>
  );
};
