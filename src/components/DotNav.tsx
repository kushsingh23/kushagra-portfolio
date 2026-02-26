import { motion } from 'motion/react';

interface DotNavProps {
  sections: string[];
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function DotNav({ sections, activeSection, onNavigate }: DotNavProps) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 hidden md:flex">
      {sections.map((section) => (
        <button
          key={section}
          onClick={() => onNavigate(section)}
          className="group relative flex items-center justify-end w-8 h-8 focus:outline-none"
          aria-label={`Navigate to ${section}`}
        >
          <span className="absolute right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[10px] tracking-[0.2em] uppercase text-gold-400 font-medium">
            {section}
          </span>
          <div className="relative flex items-center justify-center w-full h-full">
            <motion.div
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                activeSection === section ? 'bg-gold-400' : 'bg-white/20 group-hover:bg-white/50'
              }`}
              animate={{
                scale: activeSection === section ? 1.5 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
            {activeSection === section && (
              <motion.div
                className="absolute w-4 h-4 rounded-full border border-gold-400/50"
                layoutId="activeDotRing"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
