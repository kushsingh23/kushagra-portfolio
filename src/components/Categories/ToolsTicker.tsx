import { tools } from '../../content';

export function ToolsTicker() {
  // Replace text placeholders with SVGs in /public/logos/ when available.
  const items = [...tools, ...tools];

  return (
    <div className="w-full h-[72px] shrink-0 border-t border-white/5 bg-black/15 backdrop-blur-sm overflow-hidden px-4 md:px-8 z-0">
      <style>{`
        @keyframes local-marquee {
          0% { transform: translate3d(0,0,0); }
          100% { transform: translate3d(-50%,0,0); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: local-marquee 30s linear infinite;
          will-change: transform;
        }
        .ticker-wrap:hover .ticker-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
        }
      `}</style>

      <div className="ticker-wrap w-full h-full overflow-hidden flex items-center">
        <div className="ticker-track gap-12 md:gap-16">
          {items.map((tool, i) => (
            <div key={`${tool.name}-${i}`} className="flex items-center justify-center h-full">
              {tool.logoSrc ? (
                <img
                  src={tool.logoSrc}
                  alt={tool.name}
                  className="h-6 md:h-8 opacity-40 hover:opacity-100 transition-opacity duration-300 object-contain"
                  draggable={false}
                />
              ) : (
                <span className="font-semibold tracking-[0.22em] uppercase text-white/70 hover:text-white/90 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.35)] transition-all duration-300 whitespace-nowrap">
                  {tool.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
