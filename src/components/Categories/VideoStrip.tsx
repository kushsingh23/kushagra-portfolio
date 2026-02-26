import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { Category, VideoItem } from '../../content';

interface VideoStripProps {
  category: Category | null;
  activeVideo: VideoItem | null;
  onHover: (video: VideoItem) => void;
  isActive: boolean;
}

export function VideoStrip({ category, activeVideo, onHover, isActive }: VideoStripProps) {
  if (!category) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={category.key}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4 }}
        className="h-[80%] w-full overflow-y-auto hide-scrollbar flex flex-col gap-4 py-4 px-2"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
          maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
        }}
      >
        {category.items.map((video) => (
          <StripItem 
            key={video.id} 
            video={video} 
            isActiveVideo={activeVideo?.id === video.id}
            onHover={() => onHover(video)}
            isSectionActive={isActive}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

function StripItem({ video, isActiveVideo, onHover, isSectionActive }: { 
  key?: React.Key;
  video: VideoItem; 
  isActiveVideo: boolean; 
  onHover: () => void;
  isSectionActive: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVertical = video.aspectRatio !== '16:9';
  const isLocal = video.type === 'local';

  useEffect(() => {
    if (videoRef.current && isLocal) {
      if (isActiveVideo && isSectionActive) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActiveVideo, isSectionActive, isLocal]);

  return (
    <div 
      className={`
        relative w-full ${isVertical ? 'aspect-[9/16]' : 'aspect-video'} rounded-lg overflow-hidden cursor-pointer
        border transition-all duration-300 flex-shrink-0 bg-charcoal-800
        ${isActiveVideo ? 'border-gold-400/50 scale-105 shadow-[0_0_15px_rgba(212,175,55,0.1)]' : 'border-white/10 hover:border-white/30'}
      `}
      onMouseEnter={onHover}
    >
      <img 
        src={video.poster} 
        alt={video.title} 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isLocal && isActiveVideo && isSectionActive ? 'opacity-0' : 'opacity-100'}`}
        referrerPolicy="no-referrer"
      />
      
      {isLocal && (
        <video
          ref={videoRef}
          src={video.src}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isActiveVideo && isSectionActive ? 'opacity-100' : 'opacity-0'}`}
          muted
          loop
          playsInline
          preload="none"
        />
      )}

      {!isLocal && (
        <div className="absolute top-2 right-2 p-1.5 bg-charcoal-900/60 backdrop-blur-sm rounded-full border border-white/10">
          <ExternalLink size={12} className="text-white/80" />
        </div>
      )}
    </div>
  );
}
