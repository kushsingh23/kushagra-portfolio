import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Play, Volume2, VolumeX } from 'lucide-react';
import { VideoItem } from '../../content';

interface StagePlayerProps {
  activeVideo: VideoItem | null;
  isPlaying: boolean;
}

export function StagePlayer({ activeVideo, isPlaying }: StagePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplay policies: keep muted by default; user can unmute via button click. [web:370]
  const [isMuted, setIsMuted] = useState(true);

  const isLocal = activeVideo?.type === 'local';
  const isVertical = activeVideo?.aspectRatio !== '16:9'; // default 9:16

  const src = useMemo(() => (isLocal ? activeVideo?.src ?? null : null), [isLocal, activeVideo?.src]);
  const poster = activeVideo?.poster ?? '';

  // Keep the <video> element stable; when src changes, force reload and then play/pause.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Keep DOM muted flag in sync (important after remounts / Safari quirks)
    v.muted = isMuted;
    v.volume = 1;

    // If no active local src, stop playback and reset.
    if (!src) {
      try {
        v.pause();
        v.removeAttribute('src');
        v.load();
      } catch {
        // ignore
      }
      return;
    }

    // Update src only when it changes
    const currentAttrSrc = v.getAttribute('src');
    if (currentAttrSrc !== src) {
      v.setAttribute('src', src);
    }

    v.load();

    if (isPlaying) {
      const p = v.play();
      if (p && typeof (p as any).catch === 'function') (p as any).catch(() => {});
    } else {
      v.pause();
    }
  }, [src, isPlaying, isMuted]);

  // Helps Safari: when media becomes ready, try to play again.
  const handleCanPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      const p = v.play();
      if (p && typeof (p as any).catch === 'function') (p as any).catch(() => {});
    }
  };

  const toggleMute = () => {
    setIsMuted((m) => {
      const next = !m;
      const v = videoRef.current;
      if (v) {
        v.muted = next;
        v.volume = 1;
        // If user just unmuted, try to keep playback going.
        if (isPlaying) v.play().catch(() => {});
      }
      return next;
    });
  };

  return (
    <div
      className={`w-full max-w-[320px] lg:max-w-[360px] ${
        isVertical ? 'aspect-[9/16]' : 'aspect-video max-w-3xl'
      } rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative bg-charcoal-800 transition-all duration-500 mx-auto`}
    >
      {/* Local video layer (stable, never unmounted) */}
      <div className={`absolute inset-0 ${isLocal ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}>
        <video
          ref={videoRef}
          poster={poster}
          className="w-full h-full object-cover"
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onCanPlay={handleCanPlay}
        />

        {/* Mute/Unmute button (only for local videos) */}
        {isLocal && src && (
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full bg-black/35 border border-white/15 text-white/90 text-xs tracking-wide hover:bg-black/55 transition"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        )}
      </div>

      {/* Non-local layer (Instagram/YouTube poster + button) */}
      <AnimatePresence initial={false}>
        {!isLocal && activeVideo ? (
          <motion.div
            key={activeVideo.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <div className="w-full h-full relative">
              <img
                src={activeVideo.poster}
                alt={activeVideo.title || 'Video poster'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal-900/40 backdrop-blur-[2px]">
                {activeVideo.type === 'youtube' && activeVideo.youtubeUrl && (
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white backdrop-blur-md transition-all hover:scale-105 hover:border-gold-400/50"
                  >
                    <Play size={16} className="fill-current" />
                    <span className="text-sm font-medium tracking-wide">Open on YouTube</span>
                  </a>
                )}

                {activeVideo.type === 'instagram' && activeVideo.instagramUrl && (
                  <a
                    href={activeVideo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white backdrop-blur-md transition-all hover:scale-105 hover:border-gold-400/50"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm font-medium tracking-wide">Open on Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Empty state */}
      {!activeVideo && (
        <motion.div className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="text-white/20 font-serif text-xl md:text-2xl italic">Select a category</div>
        </motion.div>
      )}
    </div>
  );
}
