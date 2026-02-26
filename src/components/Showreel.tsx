import { useState } from 'react';
import { Play } from 'lucide-react';
import { aboutCards } from '../content';

export function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="showreel" className="scroll-snap-section min-h-screen w-full flex flex-col items-center justify-center relative px-6 md:px-12 lg:px-24 py-24">
      <div className="w-full max-w-6xl flex flex-col gap-12">
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Showcase & Background</h2>
            <p className="text-gray-400 font-light max-w-xl text-sm md:text-base">A curated look at my work and the technical foundation behind it.</p>
          </div>
        </div>

        {/* Showcase Video Block */}
        <div className="flex flex-col gap-3">
          {/* Replace /public/videos/showcase.mp4 and /public/videos/showcase.jpg */}
          <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-charcoal-800 relative group shadow-2xl">
            {!isPlaying ? (
              <>
                <div 
                  className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer"
                  onClick={() => setIsPlaying(true)}
                >
                   <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-charcoal-900/60 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-gold-400/20 group-hover:border-gold-400/50 transition-all duration-500 hover:scale-105">
                     <Play className="w-6 h-6 md:w-8 md:h-8 text-white ml-1 group-hover:text-gold-400 transition-colors fill-current" />
                   </div>
                </div>
                <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl z-20" />
                <img 
                  src="/videos/showcase.jpg" 
                  alt="Showcase Poster" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500" 
                  onError={(e) => {
                    // Fallback if poster is missing
                    (e.target as HTMLImageElement).src = "https://picsum.photos/seed/showcase/1920/1080";
                  }}
                />
              </>
            ) : (
              <video 
                src="/videos/showcase.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* About Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="p-6 md:p-8 rounded-xl border border-white/5 bg-charcoal-800/30 backdrop-blur-sm hover:bg-charcoal-800 transition-colors duration-300 flex flex-col">
              <h3 className="text-xl md:text-2xl font-serif text-white mb-4">{card.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light flex-1">{card.text}</p>
              {card.disclaimer && (
                <span className="text-[10px] text-gold-400/60 italic mt-6 block tracking-wide">
                  * {card.disclaimer}
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
