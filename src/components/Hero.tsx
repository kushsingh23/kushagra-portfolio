import { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Youtube, Linkedin, Mail, ChevronDown } from 'lucide-react';

interface HeroProps {
  onScrollDown: () => void;
}

export function Hero({ onScrollDown }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="scroll-snap-section h-screen w-full flex flex-col items-center justify-center relative px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 z-10">
        
        {/* Left Column: Text & Icons */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white tracking-tight mb-8"
          >
            Kushagra Singh
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-base md:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-[65ch] font-light mb-12"
          >
            I am a specialized AI Filmmaker and Cinematic Ad Producer dedicated to creating high-fidelity visual content that dominates the digital landscape. My work bridges the gap between high-end cinematic aesthetics and viral performance. I focus on producing broadcast-quality AI videos—ranging from visually stunning cinematic sequences to high-engagement AI UGC (User Generated Content) and "funny" ads—specifically engineered to stop the scroll and satisfy the algorithm.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex gap-6"
          >
            {[
              { Icon: Instagram, href: "https://www.instagram.com/latv.ai/" },
              { Icon: Youtube, href: "https://youtube.com/@latv.ai69" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/kushagrasingh23" },
              { Icon: Mail, href: "mailto:kushjiya23@gmail.com" }
            ].map(({ Icon, href }, i) => (
              <a 
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-gold-400 hover:border-gold-400/50 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300"
              >
                <Icon size={20} strokeWidth={1.5} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Circular Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-56 h-56 md:w-[260px] md:h-[260px] lg:w-[280px] lg:h-[280px] rounded-full border border-gold-400/30 shadow-[0_0_40px_rgba(212,175,55,0.15)] bg-charcoal-800/50 backdrop-blur-sm overflow-hidden flex-shrink-0"
        >
          {/* Fallback Initials */}
          <div className="absolute inset-0 flex items-center justify-center text-5xl md:text-7xl font-serif text-gold-400/30">
            KS
          </div>

          {/* Replace /public/images/profile.jpg with your photo */}
          {!imgError && (
            <img
              src="/images/profile.jpg"
              alt="Kushagra Singh"
              className="absolute inset-0 w-full h-full object-cover z-10"
              onError={() => setImgError(true)}
            />
          )}

          {/* Animated Light Sweep */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent motion-reduce:hidden"
            animate={{ x: ['-200%', '200%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
          />
        </motion.div>

      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        onClick={onScrollDown}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50 hover:text-gold-400 transition-colors duration-300 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  );
}
