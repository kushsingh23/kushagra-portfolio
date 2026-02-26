import { motion } from 'motion/react';
import { Lock } from 'lucide-react';
import { Category } from '../../content';

interface CategoryPanelsProps {
  categories: Category[];
  activeCategory: Category | null;
  lockedCategoryKey: string | null;
  onHover: (category: Category) => void;
  onClick: (category: Category) => void;
}

export function CategoryPanels({ categories, activeCategory, lockedCategoryKey, onHover, onClick }: CategoryPanelsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 w-full aspect-square max-w-md mx-auto">
      {categories.map((category) => {
        const isActive = activeCategory?.key === category.key;
        const isLocked = lockedCategoryKey === category.key;
        
        return (
          <motion.div
            key={category.key}
            onMouseEnter={() => onHover(category)}
            onClick={() => onClick(category)}
            className={`
              relative flex flex-col items-center justify-center p-4 md:p-6 rounded-2xl cursor-pointer
              border transition-all duration-500
              ${isActive 
                ? 'bg-charcoal-800 border-gold-400/30 shadow-[0_0_30px_rgba(212,175,55,0.05)]' 
                : 'bg-charcoal-800/30 border-white/5 hover:border-white/10'}
              ${isLocked ? 'ring-1 ring-gold-400/50' : ''}
            `}
            animate={{
              scale: isActive ? 1.03 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {isLocked && (
              <div className="absolute top-3 right-3 text-gold-400/70">
                <Lock size={12} />
              </div>
            )}
            <h3 className={`
              text-sm md:text-lg font-serif tracking-wide text-center transition-colors duration-300
              ${isActive ? 'text-gold-400' : 'text-white/70'}
            `}>
              {category.label}
            </h3>
          </motion.div>
        );
      })}
    </div>
  );
}
